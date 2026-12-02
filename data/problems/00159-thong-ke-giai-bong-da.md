---
title: "Thống kê giải bóng đá"
slug: "thong-ke-giai-bong-da"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "UNION", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Teams`

| Column Name | Type |
| :--- | :--- |
| team_id | int |
| team_name | varchar |

`team_id` là khóa chính của bảng này.  
Mỗi dòng trong bảng này chứa mã định danh và tên của một đội bóng tham gia giải đấu.

Bảng: `Matches`

| Column Name | Type |
| :--- | :--- |
| home_team_id | int |
| away_team_id | int |
| home_team_goals | int |
| away_team_goals | int |

`(home_team_id, away_team_id)` là khóa chính của bảng này.  
Mỗi dòng chứa thông tin về trận đấu đã diễn ra giữa đội nhà (`home_team_id`) và đội khách (`away_team_id`), cùng số bàn thắng mà đội nhà ghi được (`home_team_goals`) và đội khách ghi được (`away_team_goals`).

Viết giải pháp SQL để lập bảng xếp hạng thống kê của giải bóng đá. Quy tắc tính điểm như sau:
- Thắng một trận được cộng 3 điểm.
- Hòa một trận được cộng 1 điểm.
- Thua một trận không được điểm nào (0 điểm).

Bảng kết quả cần bao gồm:
- `team_name`: Tên đội bóng.
- `matches_played`: Tổng số trận đội đã thi đấu (cả sân nhà và sân khách).
- `points`: Tổng số điểm tích lũy được.
- `goal_for`: Tổng số bàn thắng đội đã ghi được qua tất cả các trận.
- `goal_against`: Tổng số bàn thua mà đội phải nhận qua tất cả các trận.
- `goal_diff`: Hiệu số bàn thắng bại (`goal_for - goal_against`).

Sắp xếp kết quả theo:
1. `points` giảm dần.
2. Nếu bằng điểm, sắp xếp theo `goal_diff` giảm dần.
3. Nếu vẫn bằng nhau, sắp xếp theo `team_name` tăng dần theo thứ tự bảng chữ cái.

Chỉ đưa vào bảng kết quả những đội bóng đã thi đấu ít nhất 1 trận.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Teams`:

| team_id | team_name |
| :--- | :--- |
| 1 | Ajax |
| 4 | Dortmund |
| 6 | Arsenal |

Bảng `Matches`:

| home_team_id | away_team_id | home_team_goals | away_team_goals |
| :--- | :--- | :--- | :--- |
| 1 | 4 | 0 | 1 |
| 1 | 6 | 3 | 3 |
| 4 | 1 | 5 | 2 |
| 6 | 1 | 0 | 0 |

#### Kết quả đầu ra (Output):

| team_name | matches_played | points | goal_for | goal_against | goal_diff |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Dortmund | 2 | 6 | 6 | 2 | 4 |
| Arsenal | 2 | 2 | 3 | 3 | 0 |
| Ajax | 4 | 2 | 5 | 9 | -4 |

#### Giải thích:

- Dortmund: Đấu 2 trận (thắng Ajax 1-0 trên sân khách và thắng 5-2 trên sân nhà), có 6 điểm. Ghi 6 bàn, thủng lưới 2 bàn, hiệu số +4.
- Arsenal: Đấu 2 trận (hòa 3-3 trên sân Ajax và hòa 0-0 trên sân nhà), có 2 điểm. Ghi 3 bàn, thủng lưới 3 bàn, hiệu số 0.
- Ajax: Đấu 4 trận (thua 2 trận trước Dortmund, hòa 2 trận trước Arsenal), có 2 điểm. Ghi 5 bàn, thủng lưới 9 bàn, hiệu số -4.
- Xếp hạng: Dortmund đứng đầu (6 điểm), Arsenal đứng thứ hai (2 điểm, hiệu số 0), Ajax đứng thứ ba (2 điểm, hiệu số -4).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Scores AS (
    SELECT
        home_team_id AS team_id,
        CASE
            WHEN home_team_goals > away_team_goals THEN 3
            WHEN home_team_goals < away_team_goals THEN 0
            ELSE 1
        END AS score,
        home_team_goals AS goals,
        away_team_goals AS away_goals
    FROM Matches
    UNION ALL
    SELECT
        away_team_id AS team_id,
        CASE
            WHEN home_team_goals > away_team_goals THEN 0
            WHEN home_team_goals < away_team_goals THEN 3
            ELSE 1
        END AS score,
        away_team_goals AS goals,
        home_team_goals AS away_goals
    FROM Matches
)
SELECT
    t.team_name,
    COUNT(*) AS matches_played,
    SUM(s.score) AS points,
    SUM(s.goals) AS goal_for,
    SUM(s.away_goals) AS goal_against,
    SUM(s.goals) - SUM(s.away_goals) AS goal_diff
FROM Scores s
JOIN Teams t ON s.team_id = t.team_id
GROUP BY s.team_id, t.team_name
ORDER BY points DESC, goal_diff DESC, t.team_name ASC;
```

```sql:solution:mssql
WITH Scores AS (
    SELECT
        [home_team_id] AS team_id,
        CASE
            WHEN [home_team_goals] > [away_team_goals] THEN 3
            WHEN [home_team_goals] < [away_team_goals] THEN 0
            ELSE 1
        END AS score,
        [home_team_goals] AS goals,
        [away_team_goals] AS away_goals
    FROM [Matches]
    UNION ALL
    SELECT
        [away_team_id] AS team_id,
        CASE
            WHEN [home_team_goals] > [away_team_goals] THEN 0
            WHEN [home_team_goals] < [away_team_goals] THEN 3
            ELSE 1
        END AS score,
        [away_team_goals] AS goals,
        [home_team_goals] AS away_goals
    FROM [Matches]
)
SELECT
    t.[team_name],
    COUNT(*) AS matches_played,
    SUM(s.score) AS points,
    SUM(s.goals) AS goal_for,
    SUM(s.away_goals) AS goal_against,
    SUM(s.goals) - SUM(s.away_goals) AS goal_diff
FROM Scores s
JOIN [Teams] t ON s.team_id = t.[team_id]
GROUP BY s.team_id, t.[team_name]
ORDER BY points DESC, goal_diff DESC, t.[team_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Teams (
    team_id INT,
    team_name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Matches (
    home_team_id INT,
    away_team_id INT,
    home_team_goals INT,
    away_team_goals INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Teams')
CREATE TABLE [Teams] (
    [team_id] INT,
    [team_name] VARCHAR(20)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Matches')
CREATE TABLE [Matches] (
    [home_team_id] INT,
    [away_team_id] INT,
    [home_team_goals] INT,
    [away_team_goals] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Teams (team_id, team_name) values ('1', 'Ajax');

insert into Teams (team_id, team_name) values ('4', 'Dortmund');

insert into Teams (team_id, team_name) values ('6', 'Arsenal');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('1', '4', '0', '1');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('1', '6', '3', '3');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('4', '1', '5', '2');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('6', '1', '0', '0');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('1', 'Ajax');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('4', 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('6', 'Arsenal');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('1', '4', '0', '1');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('1', '6', '3', '3');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('4', '1', '5', '2');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('6', '1', '0', '0');
```

```testcase:002-sample:sample:mysql
insert into Teams (team_id, team_name) values ('1', 'Ajax');

insert into Teams (team_id, team_name) values ('1', 'Ajax');

insert into Teams (team_id, team_name) values ('4', 'Dortmund');

insert into Teams (team_id, team_name) values ('4', 'Dortmund');

insert into Teams (team_id, team_name) values ('6', 'Arsenal');

insert into Teams (team_id, team_name) values ('6', 'Arsenal');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('1', '4', '0', '1');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('1', '4', '0', '1');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('1', '6', '3', '3');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('1', '6', '3', '3');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('4', '1', '5', '2');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('4', '1', '5', '2');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('6', '1', '0', '0');

insert into Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) values ('6', '1', '0', '0');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('1', 'Ajax');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('1', 'Ajax');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('4', 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('4', 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('6', 'Arsenal');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('6', 'Arsenal');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('1', '4', '0', '1');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('1', '4', '0', '1');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('1', '6', '3', '3');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('1', '6', '3', '3');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('4', '1', '5', '2');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('4', '1', '5', '2');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('6', '1', '0', '0');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES ('6', '1', '0', '0');
```

```testcase:003-sample:sample:mysql
insert into Teams (team_id, team_name) values ('1', 'Ajax');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES ('1', 'Ajax');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Real');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Barca');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 3, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Real');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Barca');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 3, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Liverpool');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Chelsea');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 2, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Liverpool');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Chelsea');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 2, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Milan');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Inter');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 0, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Milan');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Inter');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 0, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'PSG');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Lyon');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Monaco');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 2, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'PSG');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Lyon');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Monaco');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 2, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'TeamA');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'TeamB');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'TeamC');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 3, 4, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 3, 1, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'TeamA');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'TeamB');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'TeamC');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 3, 4, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 3, 1, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Beta');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Alpha');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 1, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Beta');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Alpha');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 1, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (10, 'Juve');

INSERT INTO Teams (team_id, team_name) VALUES (20, 'Roma');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (10, 20, 2, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (20, 10, 3, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Juve');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (20, 'Roma');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (10, 20, 2, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (20, 10, 3, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 1, 4, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 1, 3, 3);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 3, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 2, 2, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 2, 1, 0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 1, 4, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 1, 3, 3);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 3, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 2, 2, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 2, 1, 0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Teams (team_id, team_name) VALUES (5, 'Schalke');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 4, 3, 3);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 5, 1, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 2, 1, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 5, 4, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 1, 0, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (5, 2, 4, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 3, 4, 0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (5, 'Schalke');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 4, 3, 3);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 5, 1, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 2, 1, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 5, 4, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 1, 0, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (5, 2, 4, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 3, 4, 0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 2, 3, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 4, 3, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 3, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 4, 2, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 2, 2, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 2, 3, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 4, 3, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 3, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 4, 2, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 2, 2, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Teams (team_id, team_name) VALUES (5, 'Schalke');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (5, 3, 4, 3);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 4, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 5, 2, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 4, 1, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (5, 'Schalke');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (5, 3, 4, 3);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 4, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 5, 2, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 4, 1, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Teams (team_id, team_name) VALUES (5, 'Schalke');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 4, 4, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (5, 4, 3, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 0, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 1, 0, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (5, 1, 2, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (5, 'Schalke');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 4, 4, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (5, 4, 3, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 0, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 1, 0, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (5, 1, 2, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 1, 1, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 2, 3);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 3, 1, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 1, 3, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 4, 4, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 1, 1, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 2, 3);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 3, 1, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 1, 3, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 4, 4, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 4, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 3, 4, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 1, 2, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 3, 2, 3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 4, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 3, 4, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 1, 2, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 3, 2, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 3, 0, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 1, 0, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 2, 3, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 4, 3, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 4, 2, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 4, 3, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 3, 0, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 1, 0, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 2, 3, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 4, 3, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 4, 2, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 4, 3, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 2, 3, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 2, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 3, 0, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 2, 3, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 2, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 3, 0, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 2, 3, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 1, 1, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 1, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 1, 3, 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 2, 3, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 1, 1, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 1, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 1, 3, 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 3, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 1, 0, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 2, 1, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 3, 3, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 3, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 1, 0, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 2, 1, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 3, 3, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 4, 1, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 4, 4, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 1, 2, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 1, 0, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 1, 0, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 3, 2, 3);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 4, 1, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 4, 4, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 1, 2, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 1, 0, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 1, 0, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 3, 2, 3);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 3, 1, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 1, 4, 3);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 1, 3, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 2, 0, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 2, 4, 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 3, 1, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 1, 4, 3);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 1, 3, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 2, 0, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 2, 4, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES (1, 'Bayern');

INSERT INTO Teams (team_id, team_name) VALUES (2, 'Dortmund');

INSERT INTO Teams (team_id, team_name) VALUES (3, 'Leipzig');

INSERT INTO Teams (team_id, team_name) VALUES (4, 'Bayer');

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 1, 3, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (4, 1, 2, 2);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 3, 4, 1);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 3, 2, 3);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (2, 1, 0, 0);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (3, 4, 4, 4);

INSERT INTO Matches (home_team_id, away_team_id, home_team_goals, away_team_goals) VALUES (1, 4, 0, 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Bayern');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Dortmund');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Leipzig');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Bayer');

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 1, 3, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (4, 1, 2, 2);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 3, 4, 1);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 3, 2, 3);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (2, 1, 0, 0);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (3, 4, 4, 4);

INSERT INTO [Matches] ([home_team_id], [away_team_id], [home_team_goals], [away_team_goals]) VALUES (1, 4, 0, 3);
```
