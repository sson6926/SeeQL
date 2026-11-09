---
title: "Người chiến thắng giải đấu"
slug: "nguoi-chien-thang-giai-dau"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Players`

| Column Name | Type |
| :--- | :--- |
| player_id | int |
| group_id | int |

`player_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này cho biết mã nhóm (`group_id`) của từng người chơi (`player_id`).

Bảng: `Matches`

| Column Name | Type |
| :--- | :--- |
| match_id | int |
| first_player | int |
| second_player | int |
| first_score | int |
| second_score | int |

`match_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng là bản ghi của một trận đấu giữa `first_player` và `second_player`.  
`first_score` và `second_score` lần lượt là số điểm ghi được của `first_player` và `second_player`.  
Giả định rằng trong mỗi trận đấu, cả hai người chơi đều thuộc cùng một nhóm.

Người chiến thắng ở mỗi nhóm là người chơi có tổng số điểm ghi được cao nhất trong nhóm đó. Trong trường hợp có nhiều người bằng điểm cao nhất, người chơi có `player_id` **nhỏ nhất** sẽ là người chiến thắng.

Viết truy vấn SQL để tìm người chiến thắng ở mỗi nhóm.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Players`:

| player_id | group_id |
| :--- | :--- |
| 15 | 1 |
| 25 | 1 |
| 30 | 1 |
| 45 | 1 |
| 10 | 2 |
| 35 | 2 |
| 50 | 2 |
| 20 | 3 |
| 40 | 3 |

Bảng `Matches`:

| match_id | first_player | second_player | first_score | second_score |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 15 | 45 | 3 | 0 |
| 2 | 30 | 25 | 1 | 2 |
| 3 | 30 | 15 | 2 | 0 |
| 4 | 40 | 20 | 5 | 2 |
| 5 | 35 | 50 | 1 | 1 |

#### Kết quả đầu ra (Output):

| group_id | player_id |
| :--- | :--- |
| 1 | 15 |
| 2 | 35 |
| 3 | 40 |

#### Giải thích:

- Nhóm 1:
  - Người chơi 15: ghi 3 điểm (trận 1) + 0 điểm (trận 3) = 3 điểm.
  - Người chơi 25: ghi 2 điểm (trận 2).
  - Người chơi 30: ghi 1 điểm (trận 2) + 2 điểm (trận 3) = 3 điểm.
  - Người chơi 45: ghi 0 điểm.
  - Cả người chơi 15 và 30 đều có 3 điểm, nhưng người chơi 15 có ID nhỏ hơn nên thắng nhóm 1.
- Nhóm 2:
  - Người chơi 35: ghi 1 điểm.
  - Người chơi 50: ghi 1 điểm.
  - Người chơi 10: ghi 0 điểm.
  - Người chơi 35 có ID nhỏ hơn người chơi 50 nên thắng nhóm 2.
- Nhóm 3:
  - Người chơi 40: ghi 5 điểm.
  - Người chơi 20: ghi 2 điểm.
  - Người chơi 40 có điểm cao nhất nên thắng nhóm 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH PlayerScores AS (
    SELECT first_player AS player_id, first_score AS score FROM Matches
    UNION ALL
    SELECT second_player AS player_id, second_score AS score FROM Matches
),
TotalScores AS (
    SELECT
        p.group_id,
        p.player_id,
        COALESCE(SUM(ps.score), 0) AS total_score
    FROM Players p
    LEFT JOIN PlayerScores ps ON p.player_id = ps.player_id
    GROUP BY p.group_id, p.player_id
),
RankedPlayers AS (
    SELECT
        group_id,
        player_id,
        ROW_NUMBER() OVER (
            PARTITION BY group_id
            ORDER BY total_score DESC, player_id ASC
        ) AS rn
    FROM TotalScores
)
SELECT group_id, player_id
FROM RankedPlayers
WHERE rn = 1;
```

```sql:solution:mssql
WITH PlayerScores AS (
    SELECT [first_player] AS player_id, [first_score] AS score FROM [Matches]
    UNION ALL
    SELECT [second_player] AS player_id, [second_score] AS score FROM [Matches]
),
TotalScores AS (
    SELECT
        p.[group_id],
        p.[player_id],
        COALESCE(SUM(ps.score), 0) AS total_score
    FROM [Players] p
    LEFT JOIN PlayerScores ps ON p.[player_id] = ps.player_id
    GROUP BY p.[group_id], p.[player_id]
),
RankedPlayers AS (
    SELECT
        [group_id],
        [player_id],
        ROW_NUMBER() OVER (
            PARTITION BY [group_id]
            ORDER BY total_score DESC, [player_id] ASC
        ) AS rn
    FROM TotalScores
)
SELECT [group_id], [player_id]
FROM RankedPlayers
WHERE rn = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Players (
    player_id INT,
    group_id INT
);

CREATE TABLE IF NOT EXISTS Matches (
    match_id INT,
    first_player INT,
    second_player INT,
    first_score INT,
    second_score INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Players')
CREATE TABLE [Players] (
    [player_id] INT,
    [group_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Matches')
CREATE TABLE [Matches] (
    [match_id] INT,
    [first_player] INT,
    [second_player] INT,
    [first_score] INT,
    [second_score] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Players (player_id, group_id) values ('10', '2');
insert into Players (player_id, group_id) values ('15', '1');
insert into Players (player_id, group_id) values ('20', '3');
insert into Players (player_id, group_id) values ('25', '1');
insert into Players (player_id, group_id) values ('30', '1');
insert into Players (player_id, group_id) values ('35', '2');
insert into Players (player_id, group_id) values ('40', '3');
insert into Players (player_id, group_id) values ('45', '1');
insert into Players (player_id, group_id) values ('50', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('1', '15', '45', '3', '0');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('2', '30', '25', '1', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('3', '30', '15', '2', '0');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('4', '40', '20', '5', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('5', '35', '50', '1', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (15, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (20, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (25, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (30, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (35, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (40, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (45, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (50, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 15, 45, 3, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 30, 25, 1, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 30, 15, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 40, 20, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 35, 50, 1, 1);
```

```testcase:002-sample:sample:mysql
insert into Players (player_id, group_id) values ('10', '2');
insert into Players (player_id, group_id) values ('10', '2');
insert into Players (player_id, group_id) values ('15', '1');
insert into Players (player_id, group_id) values ('15', '1');
insert into Players (player_id, group_id) values ('20', '3');
insert into Players (player_id, group_id) values ('20', '3');
insert into Players (player_id, group_id) values ('25', '1');
insert into Players (player_id, group_id) values ('25', '1');
insert into Players (player_id, group_id) values ('30', '1');
insert into Players (player_id, group_id) values ('30', '1');
insert into Players (player_id, group_id) values ('35', '2');
insert into Players (player_id, group_id) values ('35', '2');
insert into Players (player_id, group_id) values ('40', '3');
insert into Players (player_id, group_id) values ('40', '3');
insert into Players (player_id, group_id) values ('45', '1');
insert into Players (player_id, group_id) values ('45', '1');
insert into Players (player_id, group_id) values ('50', '2');
insert into Players (player_id, group_id) values ('50', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('1', '15', '45', '3', '0');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('1', '15', '45', '3', '0');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('2', '30', '25', '1', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('2', '30', '25', '1', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('3', '30', '15', '2', '0');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('3', '30', '15', '2', '0');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('4', '40', '20', '5', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('4', '40', '20', '5', '2');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('5', '35', '50', '1', '1');
insert into Matches (match_id, first_player, second_player, first_score, second_score) values ('5', '35', '50', '1', '1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (15, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (15, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (20, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (20, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (25, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (25, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (30, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (30, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (35, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (35, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (40, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (40, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (45, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (45, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (50, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (50, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 15, 45, 3, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 15, 45, 3, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 30, 25, 1, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 30, 25, 1, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 30, 15, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 30, 15, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 40, 20, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 40, 20, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 35, 50, 1, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 35, 50, 1, 1);
```

```testcase:003-hidden:hidden:mysql
insert into Players (player_id, group_id) values ('10', '2');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 2);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 3, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 3, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 1);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 4);
INSERT INTO Players (player_id, group_id) VALUES (10, 4);
INSERT INTO Players (player_id, group_id) VALUES (11, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 0, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 1, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 3, 4, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 3, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 5, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 9, 10, 4, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 10, 11, 1, 4);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 0, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 1, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 3, 4, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 3, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 5, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 9, 10, 4, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 10, 11, 1, 4);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 2);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 1, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 3, 4, 0, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 2, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 2, 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 1, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 3, 4, 0, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 2, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 2, 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 5, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 0, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 4, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 0, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 1, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 3, 5);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 5, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 0, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 4, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 0, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 1, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 3, 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 0, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 0, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 5, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 1, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 0, 5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 0, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 0, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 5, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 1, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 0, 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 3);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 4);
INSERT INTO Players (player_id, group_id) VALUES (9, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 1, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 3, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 0, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 6, 7, 5, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 8, 9, 0, 4);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 1, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 3, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 0, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 6, 7, 5, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 8, 9, 0, 4);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Players (player_id, group_id) VALUES (10, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 4, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 4, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 2, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 2, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 2, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 9, 10, 2, 3);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 4, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 4, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 2, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 9, 10, 2, 3);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 2);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 3);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 4, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 3, 4, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 5, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 6, 7, 3, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 0, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 4, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 3, 4, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 5, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 6, 7, 3, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 0, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 2);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 3);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Players (player_id, group_id) VALUES (10, 4);
INSERT INTO Players (player_id, group_id) VALUES (11, 4);
INSERT INTO Players (player_id, group_id) VALUES (12, 4);
INSERT INTO Players (player_id, group_id) VALUES (13, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 3, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 3, 4, 3, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 1, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 6, 7, 4, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 2, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 1, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 10, 11, 0, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (8, 11, 12, 0, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (9, 12, 13, 0, 0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (12, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (13, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 3, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 3, 4, 3, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 1, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 6, 7, 4, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 1, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 10, 11, 0, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (8, 11, 12, 0, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (9, 12, 13, 0, 0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 4);
INSERT INTO Players (player_id, group_id) VALUES (10, 4);
INSERT INTO Players (player_id, group_id) VALUES (11, 4);
INSERT INTO Players (player_id, group_id) VALUES (12, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 4, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 0, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 2, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 4, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 9, 10, 2, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 10, 11, 4, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (8, 11, 12, 2, 0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (12, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 4, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 0, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 4, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 9, 10, 2, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 10, 11, 4, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (8, 11, 12, 2, 0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 1);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Players (player_id, group_id) VALUES (10, 4);
INSERT INTO Players (player_id, group_id) VALUES (11, 4);
INSERT INTO Players (player_id, group_id) VALUES (12, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 5, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 3, 4, 1, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 1, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 5, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 10, 11, 2, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (8, 11, 12, 2, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (12, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 5, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 3, 4, 1, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 1, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 5, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 10, 11, 2, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (8, 11, 12, 2, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 1, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 3, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 3, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 3, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 2, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 1, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 3, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 3, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 3, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 2, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 1);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Players (player_id, group_id) VALUES (10, 4);
INSERT INTO Players (player_id, group_id) VALUES (11, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 0, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 0, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 3, 4, 4, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 3, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 2, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 2, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 10, 11, 0, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 0, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 0, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 3, 4, 4, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 3, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 2, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 2, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 10, 11, 0, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 1);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Players (player_id, group_id) VALUES (10, 3);
INSERT INTO Players (player_id, group_id) VALUES (11, 3);
INSERT INTO Players (player_id, group_id) VALUES (12, 4);
INSERT INTO Players (player_id, group_id) VALUES (13, 4);
INSERT INTO Players (player_id, group_id) VALUES (14, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 5, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 2, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 3, 4, 3, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 1, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 1, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 3, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 9, 10, 1, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (8, 10, 11, 0, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (9, 12, 13, 3, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (10, 13, 14, 4, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (12, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (13, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (14, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 5, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 2, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 3, 4, 3, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 1, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 1, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 3, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 9, 10, 1, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (8, 10, 11, 0, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (9, 12, 13, 3, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (10, 13, 14, 4, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 4, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 3, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 4, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 0, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 4, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 3, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 4, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 0, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 2);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 3);
INSERT INTO Players (player_id, group_id) VALUES (6, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 1, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 3, 4, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 5, 6, 0, 0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 1, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 3, 4, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 5, 6, 0, 0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 3);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 1, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 3, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 5, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 6, 7, 3, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 0, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 5, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 1, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 3, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 5, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 6, 7, 3, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 0, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 5, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 1);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 3, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 4, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 3, 4, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 4, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 3, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 4, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 3, 4, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 4, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 3);
INSERT INTO Players (player_id, group_id) VALUES (7, 3);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Players (player_id, group_id) VALUES (10, 4);
INSERT INTO Players (player_id, group_id) VALUES (11, 4);
INSERT INTO Players (player_id, group_id) VALUES (12, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 2, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 2, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 6, 7, 2, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 7, 8, 4, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 1, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 10, 11, 3, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (8, 11, 12, 2, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 4);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (12, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 2, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 2, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 6, 7, 2, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 7, 8, 4, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 1, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 10, 11, 3, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (8, 11, 12, 2, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 2);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 2, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 1, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 4, 5, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 1, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 2, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 1, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 4, 5, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 1, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Players (player_id, group_id) VALUES (1, 1);
INSERT INTO Players (player_id, group_id) VALUES (2, 1);
INSERT INTO Players (player_id, group_id) VALUES (3, 1);
INSERT INTO Players (player_id, group_id) VALUES (4, 1);
INSERT INTO Players (player_id, group_id) VALUES (5, 2);
INSERT INTO Players (player_id, group_id) VALUES (6, 2);
INSERT INTO Players (player_id, group_id) VALUES (7, 2);
INSERT INTO Players (player_id, group_id) VALUES (8, 3);
INSERT INTO Players (player_id, group_id) VALUES (9, 3);
INSERT INTO Players (player_id, group_id) VALUES (10, 3);
INSERT INTO Players (player_id, group_id) VALUES (11, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (1, 1, 2, 5, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (2, 2, 3, 2, 3);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (3, 3, 4, 2, 1);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (4, 5, 6, 3, 0);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (5, 6, 7, 1, 5);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (6, 8, 9, 5, 2);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (7, 9, 10, 0, 4);
INSERT INTO Matches (match_id, first_player, second_player, first_score, second_score) VALUES (8, 10, 11, 3, 4);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [group_id]) VALUES (1, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (2, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (3, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (4, 1);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (5, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (6, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (7, 2);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (8, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (9, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (10, 3);
INSERT INTO [Players] ([player_id], [group_id]) VALUES (11, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (1, 1, 2, 5, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (2, 2, 3, 2, 3);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (3, 3, 4, 2, 1);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (4, 5, 6, 3, 0);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (5, 6, 7, 1, 5);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (6, 8, 9, 5, 2);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (7, 9, 10, 0, 4);
INSERT INTO [Matches] ([match_id], [first_player], [second_player], [first_score], [second_score]) VALUES (8, 10, 11, 3, 4);
```