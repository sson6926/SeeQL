---
title: "Bảng xếp hạng Giải Ngoại hạng Anh III"
slug: "bang-xep-hang-giai-ngoai-hang-anh-iii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "RANK"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `SeasonStats`

| Column Name | Type |
| :--- | :--- |
| season_id | int |
| team_id | int |
| team_name | varchar |
| matches_played | int |
| wins | int |
| draws | int |
| losses | int |
| goals_for | int |
| goals_against | int |

`(season_id, team_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin thống kê về mã mùa giải `season_id`, mã đội bóng `team_id`, tên đội bóng `team_name`, số trận đã đấu, số trận thắng, hòa, thua, tổng số bàn thắng ghi được `goals_for`, và số bàn thua `goals_against`.

Viết một giải pháp SQL để tính tổng điểm (**points**), hiệu số bàn thắng bại (**goal_difference**), và thứ hạng (**position**) của mỗi đội bóng trong từng mùa giải (`season_id`).  
Điểm số và thứ hạng được xác định theo các quy tắc sau:
1. **Điểm số (`points`)**:
   - Thắng (`wins`): 3 điểm.
   - Hòa (`draws`): 1 điểm.
   - Thua (`losses`): 0 điểm.
2. **Hiệu số bàn thắng bại (`goal_difference`)**: `goals_for - goals_against`.
3. **Thứ hạng (`position`)**: Được tính riêng cho từng mùa giải (`PARTITION BY season_id`) sử dụng hàm `RANK()` theo thứ tự ưu tiên:
   - Tổng điểm (`points`) giảm dần.
   - Hiệu số bàn thắng bại (`goal_difference`) giảm dần.
   - Tên đội bóng (`team_name`) tăng dần (theo thứ tự bảng chữ cái).

Trả về bảng kết quả gồm các cột `season_id`, `team_id`, `team_name`, `points`, `goal_difference`, và `position` sắp xếp theo `season_id` **tăng dần**, sau đó theo `position` **tăng dần**, và sau đó theo `team_name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `SeasonStats`:

| season_id | team_id | team_name | matches_played | wins | draws | losses | goals_for | goals_against |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2021 | 1 | Manchester City | 38 | 29 | 6 | 3 | 99 | 26 |
| 2021 | 2 | Liverpool | 38 | 28 | 8 | 2 | 94 | 26 |
| 2021 | 3 | Chelsea | 38 | 21 | 11 | 6 | 76 | 33 |
| 2021 | 4 | Tottenham | 38 | 22 | 5 | 11 | 69 | 40 |
| 2021 | 5 | Arsenal | 38 | 22 | 3 | 13 | 61 | 48 |
| 2022 | 1 | Manchester City | 38 | 28 | 5 | 5 | 94 | 33 |
| 2022 | 2 | Arsenal | 38 | 26 | 6 | 6 | 88 | 43 |
| 2022 | 3 | Manchester United | 38 | 23 | 6 | 9 | 58 | 43 |
| 2022 | 4 | Newcastle | 38 | 19 | 14 | 5 | 68 | 33 |

#### Kết quả đầu ra (Output):

| season_id | team_id | team_name | points | goal_difference | position |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2021 | 1 | Manchester City | 93 | 73 | 1 |
| 2021 | 2 | Liverpool | 92 | 68 | 2 |
| 2021 | 3 | Chelsea | 74 | 43 | 3 |
| 2021 | 4 | Tottenham | 71 | 29 | 4 |
| 2021 | 5 | Arsenal | 69 | 13 | 5 |
| 2022 | 1 | Manchester City | 89 | 61 | 1 |
| 2022 | 2 | Arsenal | 84 | 45 | 2 |
| 2022 | 3 | Manchester United | 75 | 15 | 3 |
| 2022 | 4 | Newcastle | 71 | 35 | 4 |

#### Giải thích:
- Ở mùa giải 2021:
  - Manchester City đạt `29 * 3 + 6 = 93` điểm, hiệu số `99 - 26 = 73`, xếp hạng 1.
  - Liverpool đạt 92 điểm, hiệu số 68, xếp hạng 2.
  - Chelsea đạt 74 điểm, hiệu số 43, xếp hạng 3.
  - Tottenham đạt 71 điểm, hiệu số 29, xếp hạng 4.
  - Arsenal đạt 69 điểm, hiệu số 13, xếp hạng 5.
- Ở mùa giải 2022: Thứ hạng được xếp riêng độc lập với mùa giải 2021 bắt đầu từ 1 đến 4.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH TeamPoints AS (
    SELECT
        season_id,
        team_id,
        team_name,
        wins * 3 + draws AS points,
        goals_for - goals_against AS goal_difference
    FROM SeasonStats
),
RankedTeams AS (
    SELECT
        *,
        RANK() OVER (
            PARTITION BY season_id
            ORDER BY points DESC, goal_difference DESC, team_name ASC
        ) AS position
    FROM TeamPoints
)
SELECT
    season_id,
    team_id,
    team_name,
    points,
    goal_difference,
    position
FROM RankedTeams
ORDER BY season_id ASC, position ASC, team_name ASC;
```

```sql:solution:mssql
WITH TeamPoints AS (
    SELECT
        [season_id],
        [team_id],
        [team_name],
        [wins] * 3 + [draws] AS points,
        [goals_for] - [goals_against] AS goal_difference
    FROM [SeasonStats]
),
RankedTeams AS (
    SELECT
        *,
        RANK() OVER (
            PARTITION BY [season_id]
            ORDER BY points DESC, goal_difference DESC, [team_name] ASC
        ) AS position
    FROM TeamPoints
)
SELECT
    [season_id],
    [team_id],
    [team_name],
    points,
    goal_difference,
    position
FROM RankedTeams
ORDER BY [season_id] ASC, position ASC, [team_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS SeasonStats (
    season_id INT,
    team_id INT,
    team_name VARCHAR(255),
    matches_played INT,
    wins INT,
    draws INT,
    losses INT,
    goals_for INT,
    goals_against INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SeasonStats')
CREATE TABLE [SeasonStats] (
    [season_id] INT,
    [team_id] INT,
    [team_name] VARCHAR(255),
    [matches_played] INT,
    [wins] INT,
    [draws] INT,
    [losses] INT,
    [goals_for] INT,
    [goals_against] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 1, 'Manchester City', 38, 29, 6, 3, 99, 26);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 2, 'Liverpool', 38, 28, 8, 2, 94, 26);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 3, 'Chelsea', 38, 21, 11, 6, 76, 33);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 4, 'Tottenham', 38, 22, 5, 11, 69, 40);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 5, 'Arsenal', 38, 22, 3, 13, 61, 48);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 1, 'Manchester City', 38, 28, 5, 5, 94, 33);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 2, 'Arsenal', 38, 26, 6, 6, 88, 43);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 3, 'Manchester United', 38, 23, 6, 9, 58, 43);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 4, 'Newcastle', 38, 19, 14, 5, 68, 33);
```

```testcase:001-sample:sample:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 1, 'Manchester City', 38, 29, 6, 3, 99, 26);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 2, 'Liverpool', 38, 28, 8, 2, 94, 26);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 3, 'Chelsea', 38, 21, 11, 6, 76, 33);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 4, 'Tottenham', 38, 22, 5, 11, 69, 40);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 5, 'Arsenal', 38, 22, 3, 13, 61, 48);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 1, 'Manchester City', 38, 28, 5, 5, 94, 33);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 2, 'Arsenal', 38, 26, 6, 6, 88, 43);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 3, 'Manchester United', 38, 23, 6, 9, 58, 43);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 4, 'Newcastle', 38, 19, 14, 5, 68, 33);
```

```testcase:002-sample:sample:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2020, 1, 'Bayern', 10, 8, 1, 1, 30, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2020, 2, 'Dortmund', 10, 8, 1, 1, 28, 12);
```

```testcase:002-sample:sample:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2020, 1, 'Bayern', 10, 8, 1, 1, 30, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2020, 2, 'Dortmund', 10, 8, 1, 1, 28, 12);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Solo Club', 10, 5, 2, 3, 15, 10);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Solo Club', 10, 5, 2, 3, 15, 10);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Team A', 10, 6, 2, 2, 25, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Team B', 10, 6, 2, 2, 20, 15);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Team A', 10, 6, 2, 2, 25, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Team B', 10, 6, 2, 2, 20, 15);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Zeta FC', 10, 5, 0, 5, 15, 15);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Apex FC', 10, 5, 0, 5, 15, 15);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Zeta FC', 10, 5, 0, 5, 15, 15);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Apex FC', 10, 5, 0, 5, 15, 15);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Bottom 1', 10, 1, 0, 9, 5, 30);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Bottom 2', 10, 1, 0, 9, 8, 25);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Bottom 1', 10, 1, 0, 9, 5, 30);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Bottom 2', 10, 1, 0, 9, 8, 25);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2019, 1, 'Club X', 5, 5, 0, 0, 15, 2);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2020, 1, 'Club X', 5, 2, 0, 3, 8, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 1, 'Club X', 5, 0, 0, 5, 2, 18);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2019, 1, 'Club X', 5, 5, 0, 0, 15, 2);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2020, 1, 'Club X', 5, 2, 0, 3, 8, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 1, 'Club X', 5, 0, 0, 5, 2, 18);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'DrawOnly A', 5, 0, 5, 0, 0, 0);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'DrawOnly B', 5, 0, 5, 0, 0, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'DrawOnly A', 5, 0, 5, 0, 0, 0);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'DrawOnly B', 5, 0, 5, 0, 0, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Super Team', 38, 38, 0, 0, 150, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Poor Team', 38, 0, 0, 38, 10, 150);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Super Team', 38, 38, 0, 0, 150, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Poor Team', 38, 0, 0, 38, 10, 150);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Team A', 10, 10, 0, 0, 28, 3);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Team B', 10, 9, 0, 1, 26, 6);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 3, 'Team C', 10, 8, 0, 2, 24, 9);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 4, 'Team D', 10, 7, 0, 3, 22, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 5, 'Team E', 10, 6, 0, 4, 20, 15);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 6, 'Team F', 10, 5, 0, 5, 18, 18);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Team A', 10, 10, 0, 0, 28, 3);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Team B', 10, 9, 0, 1, 26, 6);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 3, 'Team C', 10, 8, 0, 2, 24, 9);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 4, 'Team D', 10, 7, 0, 3, 22, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 5, 'Team E', 10, 6, 0, 4, 20, 15);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 6, 'Team F', 10, 5, 0, 5, 18, 18);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 1, 'Beta', 5, 2, 1, 2, 10, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 2, 'Alpha', 5, 2, 1, 2, 10, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 3, 'Gamma', 5, 2, 1, 2, 10, 10);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 1, 'Beta', 5, 2, 1, 2, 10, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 2, 'Alpha', 5, 2, 1, 2, 10, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 3, 'Gamma', 5, 2, 1, 2, 10, 10);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2025, 1, 'Future FC', 10, 6, 2, 2, 20, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2010, 1, 'Past FC', 10, 6, 2, 2, 20, 10);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2025, 1, 'Future FC', 10, 6, 2, 2, 20, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2010, 1, 'Past FC', 10, 6, 2, 2, 20, 10);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 999999, 'United 999', 10, 8, 1, 1, 25, 8);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 888888, 'City 888', 10, 8, 1, 1, 25, 8);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 999999, 'United 999', 10, 8, 1, 1, 25, 8);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 888888, 'City 888', 10, 8, 1, 1, 25, 8);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2020, 1, 'Champion', 10, 7, 0, 3, 25, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 1, 'Champion', 10, 8, 0, 2, 25, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 1, 'Champion', 10, 9, 0, 1, 25, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Champion', 10, 10, 0, 0, 25, 10);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2020, 1, 'Champion', 10, 7, 0, 3, 25, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 1, 'Champion', 10, 8, 0, 2, 25, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 1, 'Champion', 10, 9, 0, 1, 25, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Champion', 10, 10, 0, 0, 25, 10);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Co-Leader A', 10, 8, 0, 2, 20, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Co-Leader B', 10, 8, 0, 2, 20, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 3, 'Third Place', 10, 7, 0, 3, 18, 12);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Co-Leader A', 10, 8, 0, 2, 20, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Co-Leader B', 10, 8, 0, 2, 20, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 3, 'Third Place', 10, 7, 0, 3, 18, 12);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'T1', 10, 2, 0, 8, 5, 20);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'T2', 10, 2, 0, 8, 10, 20);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'T1', 10, 2, 0, 8, 5, 20);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'T2', 10, 2, 0, 8, 10, 20);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'W1', 1, 1, 0, 0, 3, 0);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'L1', 1, 0, 0, 1, 0, 3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'W1', 1, 1, 0, 0, 3, 0);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'L1', 1, 0, 0, 1, 0, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 1, 'Club 1', 15, 14, 1, 1, 29, 11);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 2, 'Club 2', 15, 13, 2, 2, 28, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 3, 'Club 3', 15, 12, 0, 3, 27, 13);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 4, 'Club 4', 15, 11, 1, 4, 26, 14);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 1, 'Club 1', 15, 14, 1, 1, 29, 11);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 2, 'Club 2', 15, 13, 2, 2, 28, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 3, 'Club 3', 15, 12, 0, 3, 27, 13);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 4, 'Club 4', 15, 11, 1, 4, 26, 14);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 1, 'Club 1', 15, 14, 1, 1, 29, 11);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 2, 'Club 2', 15, 13, 2, 2, 28, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 3, 'Club 3', 15, 12, 0, 3, 27, 13);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 4, 'Club 4', 15, 11, 1, 4, 26, 14);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 1, 'Club 1', 15, 14, 1, 1, 29, 11);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 2, 'Club 2', 15, 13, 2, 2, 28, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 3, 'Club 3', 15, 12, 0, 3, 27, 13);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 4, 'Club 4', 15, 11, 1, 4, 26, 14);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'A', 10, 5, 0, 5, 30, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'B', 10, 5, 0, 5, 25, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 3, 'C', 10, 5, 0, 5, 20, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 4, 'D', 10, 5, 0, 5, 15, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 5, 'E', 10, 5, 0, 5, 10, 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'A', 10, 5, 0, 5, 30, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'B', 10, 5, 0, 5, 25, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 3, 'C', 10, 5, 0, 5, 20, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 4, 'D', 10, 5, 0, 5, 15, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 5, 'E', 10, 5, 0, 5, 10, 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Athletic Club de Bilbao', 10, 5, 2, 3, 16, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Real Sociedad de Futbol', 10, 5, 2, 3, 16, 12);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Athletic Club de Bilbao', 10, 5, 2, 3, 16, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Real Sociedad de Futbol', 10, 5, 2, 3, 16, 12);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Zero FC', 10, 0, 0, 10, 2, 35);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Hero FC', 10, 10, 0, 0, 35, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Zero FC', 10, 0, 0, 10, 2, 35);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Hero FC', 10, 10, 0, 0, 35, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2020, 1, 'Team A', 10, 9, 0, 1, 22, 4);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2020, 2, 'Team B', 10, 8, 0, 2, 19, 8);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2020, 3, 'Team C', 10, 7, 0, 3, 16, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 1, 'Team A', 10, 9, 0, 1, 22, 4);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 2, 'Team B', 10, 8, 0, 2, 19, 8);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2021, 3, 'Team C', 10, 7, 0, 3, 16, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 1, 'Team A', 10, 9, 0, 1, 22, 4);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 2, 'Team B', 10, 8, 0, 2, 19, 8);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2022, 3, 'Team C', 10, 7, 0, 3, 16, 12);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2020, 1, 'Team A', 10, 9, 0, 1, 22, 4);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2020, 2, 'Team B', 10, 8, 0, 2, 19, 8);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2020, 3, 'Team C', 10, 7, 0, 3, 16, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 1, 'Team A', 10, 9, 0, 1, 22, 4);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 2, 'Team B', 10, 8, 0, 2, 19, 8);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2021, 3, 'Team C', 10, 7, 0, 3, 16, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 1, 'Team A', 10, 9, 0, 1, 22, 4);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 2, 'Team B', 10, 8, 0, 2, 19, 8);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2022, 3, 'Team C', 10, 7, 0, 3, 16, 12);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 1, 'Side 01', 20, 19, 1, 1, 38, 2);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 2, 'Side 02', 20, 18, 2, 2, 36, 4);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 3, 'Side 03', 20, 17, 0, 3, 34, 6);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 4, 'Side 04', 20, 16, 1, 4, 32, 8);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 5, 'Side 05', 20, 15, 2, 5, 30, 10);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 6, 'Side 06', 20, 14, 0, 6, 28, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 7, 'Side 07', 20, 13, 1, 7, 26, 14);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 8, 'Side 08', 20, 12, 2, 8, 24, 16);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 9, 'Side 09', 20, 11, 0, 9, 22, 18);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2023, 10, 'Side 10', 20, 10, 1, 10, 20, 20);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 1, 'Side 01', 20, 19, 1, 1, 38, 2);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 2, 'Side 02', 20, 18, 2, 2, 36, 4);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 3, 'Side 03', 20, 17, 0, 3, 34, 6);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 4, 'Side 04', 20, 16, 1, 4, 32, 8);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 5, 'Side 05', 20, 15, 2, 5, 30, 10);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 6, 'Side 06', 20, 14, 0, 6, 28, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 7, 'Side 07', 20, 13, 1, 7, 26, 14);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 8, 'Side 08', 20, 12, 2, 8, 24, 16);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 9, 'Side 09', 20, 11, 0, 9, 22, 18);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2023, 10, 'Side 10', 20, 10, 1, 10, 20, 20);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 1, 'Premier 01', 22, 21, 1, 1, 48, 3);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 2, 'Premier 02', 22, 20, 2, 2, 46, 6);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 3, 'Premier 03', 22, 19, 3, 3, 44, 9);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 4, 'Premier 04', 22, 18, 0, 4, 42, 12);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 5, 'Premier 05', 22, 17, 1, 5, 40, 15);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 6, 'Premier 06', 22, 16, 2, 6, 38, 18);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 7, 'Premier 07', 22, 15, 3, 7, 36, 21);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 8, 'Premier 08', 22, 14, 0, 8, 34, 24);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 9, 'Premier 09', 22, 13, 1, 9, 32, 27);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 10, 'Premier 10', 22, 12, 2, 10, 30, 30);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 11, 'Premier 11', 22, 11, 3, 11, 28, 33);
INSERT INTO SeasonStats (season_id, team_id, team_name, matches_played, wins, draws, losses, goals_for, goals_against) VALUES (2024, 12, 'Premier 12', 22, 10, 0, 12, 26, 36);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 1, 'Premier 01', 22, 21, 1, 1, 48, 3);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 2, 'Premier 02', 22, 20, 2, 2, 46, 6);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 3, 'Premier 03', 22, 19, 3, 3, 44, 9);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 4, 'Premier 04', 22, 18, 0, 4, 42, 12);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 5, 'Premier 05', 22, 17, 1, 5, 40, 15);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 6, 'Premier 06', 22, 16, 2, 6, 38, 18);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 7, 'Premier 07', 22, 15, 3, 7, 36, 21);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 8, 'Premier 08', 22, 14, 0, 8, 34, 24);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 9, 'Premier 09', 22, 13, 1, 9, 32, 27);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 10, 'Premier 10', 22, 12, 2, 10, 30, 30);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 11, 'Premier 11', 22, 11, 3, 11, 28, 33);
INSERT INTO [SeasonStats] ([season_id], [team_id], [team_name], [matches_played], [wins], [draws], [losses], [goals_for], [goals_against]) VALUES (2024, 12, 'Premier 12', 22, 10, 0, 12, 26, 36);
```
