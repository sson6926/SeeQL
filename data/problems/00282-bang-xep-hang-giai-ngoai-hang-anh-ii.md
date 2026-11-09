---
title: "Bảng xếp hạng Giải Ngoại hạng Anh II"
slug: "bang-xep-hang-giai-ngoai-hang-anh-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `TeamStats`

| Column Name | Type |
| :--- | :--- |
| team_id | int |
| team_name | varchar |
| matches_played | int |
| wins | int |
| draws | int |
| losses | int |

`team_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã đội bóng, tên đội bóng, số trận đã đấu, số trận thắng, hòa và thua.

Viết một giải pháp SQL để tính tổng điểm (**points**), vị trí xếp hạng (**position**), và phân hạng (**tier**) cho mỗi đội bóng trong giải đấu theo các quy tắc sau:
1. Điểm số:
   - Thắng (`wins`): 3 điểm.
   - Hòa (`draws`): 1 điểm.
   - Thua (`losses`): 0 điểm.
2. Thứ hạng (`position`): Được xác định theo tổng điểm giảm dần sử dụng hàm `RANK()`. Nếu nhiều đội bằng điểm nhau, họ sẽ có cùng thứ hạng và thứ hạng tiếp theo sau các đội đồng hạng sẽ bị nhảy bậc.
3. Phân hạng (`tier`): Dựa trên tỷ lệ phần trăm theo thứ hạng so với tổng số đội bóng trong giải:
   - **Tier 1**: Top 33% các đội hàng đầu, tức là `position <= CEILING(total_teams / 3.0)`.
   - **Tier 2**: 33% các đội tiếp theo, tức là không thuộc Tier 1 và `position <= CEILING(2.0 * total_teams / 3.0)`.
   - **Tier 3**: Các đội còn lại.

Trả về bảng kết quả gồm các cột `team_name`, `points`, `position`, và `tier` sắp xếp theo `points` **giảm dần**, sau đó theo `team_name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `TeamStats`:

| team_id | team_name | matches_played | wins | draws | losses |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Chelsea | 22 | 13 | 2 | 7 |
| 2 | Nottingham Forest | 27 | 6 | 6 | 15 |
| 3 | Liverpool | 17 | 1 | 8 | 8 |
| 4 | Aston Villa | 20 | 1 | 6 | 13 |
| 5 | Fulham | 31 | 18 | 1 | 12 |
| 6 | Burnley | 26 | 6 | 9 | 11 |
| 7 | Newcastle United | 33 | 11 | 10 | 12 |
| 8 | Sheffield United | 20 | 18 | 2 | 0 |
| 9 | Luton Town | 5 | 4 | 0 | 1 |
| 10 | Everton | 14 | 2 | 6 | 6 |

#### Kết quả đầu ra (Output):

| team_name | points | position | tier |
| :--- | :--- | :--- | :--- |
| Sheffield United | 56 | 1 | Tier 1 |
| Fulham | 55 | 2 | Tier 1 |
| Newcastle United | 43 | 3 | Tier 1 |
| Chelsea | 41 | 4 | Tier 1 |
| Burnley | 27 | 5 | Tier 2 |
| Nottingham Forest | 24 | 6 | Tier 2 |
| Everton | 12 | 7 | Tier 2 |
| Luton Town | 12 | 7 | Tier 2 |
| Liverpool | 11 | 9 | Tier 3 |
| Aston Villa | 9 | 10 | Tier 3 |

#### Giải thích:
- Tổng số đội bóng là 10.
- Ngưỡng cho Tier 1: `CEILING(10 / 3.0) = 4`. Các đội có thứ hạng `<= 4` thuộc `Tier 1` (Sheffield United, Fulham, Newcastle United, Chelsea).
- Ngưỡng cho Tier 2: `CEILING(20 / 3.0) = 7`. Các đội có thứ hạng 5, 6, 7 thuộc `Tier 2` (Burnley, Nottingham Forest, Everton, Luton Town - cả hai đội đồng hạng 7 đều thuộc Tier 2).
- Các đội có thứ hạng `> 7` thuộc `Tier 3` (Liverpool hạng 9 và Aston Villa hạng 10).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        team_name,
        wins * 3 + draws AS points,
        RANK() OVER (ORDER BY wins * 3 + draws DESC) AS position,
        COUNT(*) OVER () AS total_teams
    FROM TeamStats
)
SELECT
    team_name,
    points,
    position,
    CASE
        WHEN position <= CEILING(total_teams / 3.0) THEN 'Tier 1'
        WHEN position <= CEILING(2.0 * total_teams / 3.0) THEN 'Tier 2'
        ELSE 'Tier 3'
    END AS tier
FROM T
ORDER BY points DESC, team_name ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [team_name],
        [wins] * 3 + [draws] AS points,
        RANK() OVER (ORDER BY [wins] * 3 + [draws] DESC) AS position,
        COUNT(*) OVER () AS total_teams
    FROM [TeamStats]
)
SELECT
    [team_name],
    points,
    position,
    CASE
        WHEN position <= CEILING(total_teams / 3.0) THEN 'Tier 1'
        WHEN position <= CEILING(2.0 * total_teams / 3.0) THEN 'Tier 2'
        ELSE 'Tier 3'
    END AS tier
FROM T
ORDER BY points DESC, [team_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS TeamStats (
    team_id INT,
    team_name VARCHAR(100),
    matches_played INT,
    wins INT,
    draws INT,
    losses INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'TeamStats')
CREATE TABLE [TeamStats] (
    [team_id] INT,
    [team_name] VARCHAR(100),
    [matches_played] INT,
    [wins] INT,
    [draws] INT,
    [losses] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Chelsea', 22, 13, 2, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Nottingham Forest', 27, 6, 6, 15);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Liverpool', 17, 1, 8, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Aston Villa', 20, 1, 6, 13);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Fulham', 31, 18, 1, 12);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Burnley', 26, 6, 9, 11);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Newcastle United', 33, 11, 10, 12);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Sheffield United', 20, 18, 2, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'Luton Town', 5, 4, 0, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Everton', 14, 2, 6, 6);
```

```testcase:001-sample:sample:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Chelsea', 22, 13, 2, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Nottingham Forest', 27, 6, 6, 15);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Liverpool', 17, 1, 8, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Aston Villa', 20, 1, 6, 13);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Fulham', 31, 18, 1, 12);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Burnley', 26, 6, 9, 11);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Newcastle United', 33, 11, 10, 12);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Sheffield United', 20, 18, 2, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'Luton Town', 5, 4, 0, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Everton', 14, 2, 6, 6);
```

```testcase:002-sample:sample:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'A', 3, 3, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'B', 3, 2, 0, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'C', 3, 1, 0, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'A', 3, 3, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'B', 3, 2, 0, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'C', 3, 1, 0, 2);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Sole Team', 10, 5, 2, 3);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Sole Team', 10, 5, 2, 3);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Alpha', 10, 6, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Beta', 10, 3, 2, 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Alpha', 10, 6, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Beta', 10, 3, 2, 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Team A', 5, 2, 1, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Team B', 5, 2, 1, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Team C', 5, 2, 1, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Team D', 5, 2, 1, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Team A', 5, 2, 1, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Team B', 5, 2, 1, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Team C', 5, 2, 1, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Team D', 5, 2, 1, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'T1', 10, 8, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'T2', 10, 6, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'T3', 10, 4, 3, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'T4', 10, 1, 1, 8);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'T1', 10, 8, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'T2', 10, 6, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'T3', 10, 4, 3, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'T4', 10, 1, 1, 8);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'E1', 10, 10, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'E2', 10, 7, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'E3', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'E4', 10, 3, 0, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'E5', 10, 0, 0, 10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'E1', 10, 10, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'E2', 10, 7, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'E3', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'E4', 10, 3, 0, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'E5', 10, 0, 0, 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Club A', 10, 10, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Club B', 10, 9, 0, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Club C', 10, 8, 0, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Club D', 10, 7, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Club E', 10, 6, 0, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Club F', 10, 5, 0, 5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Club A', 10, 10, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Club B', 10, 9, 0, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Club C', 10, 8, 0, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Club D', 10, 7, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Club E', 10, 6, 0, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Club F', 10, 5, 0, 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'C1', 10, 9, 0, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'C2', 10, 7, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'C3', 10, 7, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'C4', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'C5', 10, 3, 0, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'C6', 10, 1, 0, 9);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'C1', 10, 9, 0, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'C2', 10, 7, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'C3', 10, 7, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'C4', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'C5', 10, 3, 0, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'C6', 10, 1, 0, 9);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Side 1', 15, 14, 1, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Side 2', 15, 13, 0, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Side 3', 15, 12, 1, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Side 4', 15, 11, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Side 5', 15, 10, 1, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Side 6', 15, 9, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Side 7', 15, 8, 1, 6);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Side 1', 15, 14, 1, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Side 2', 15, 13, 0, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Side 3', 15, 12, 1, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Side 4', 15, 11, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Side 5', 15, 10, 1, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Side 6', 15, 9, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Side 7', 15, 8, 1, 6);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Squad 1', 20, 18, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Squad 2', 20, 16, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Squad 3', 20, 14, 3, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Squad 4', 20, 12, 4, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Squad 5', 20, 10, 5, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Squad 6', 20, 8, 6, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Squad 7', 20, 6, 7, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Squad 8', 20, 4, 8, 8);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Squad 1', 20, 18, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Squad 2', 20, 16, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Squad 3', 20, 14, 3, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Squad 4', 20, 12, 4, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Squad 5', 20, 10, 5, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Squad 6', 20, 8, 6, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Squad 7', 20, 6, 7, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Squad 8', 20, 4, 8, 8);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Team 01', 10, 9, 0, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Team 02', 10, 8, 0, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Team 03', 10, 7, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Team 04', 10, 6, 0, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Team 05', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Team 06', 10, 4, 0, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Team 07', 10, 3, 0, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Team 08', 10, 2, 0, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'Team 09', 10, 1, 0, 9);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Team 01', 10, 9, 0, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Team 02', 10, 8, 0, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Team 03', 10, 7, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Team 04', 10, 6, 0, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Team 05', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Team 06', 10, 4, 0, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Team 07', 10, 3, 0, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Team 08', 10, 2, 0, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'Team 09', 10, 1, 0, 9);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'X1', 5, 4, 1, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'X2', 5, 4, 1, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'X3', 5, 2, 0, 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'X1', 5, 4, 1, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'X2', 5, 4, 1, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'X3', 5, 2, 0, 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Zero A', 4, 0, 0, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Zero B', 4, 0, 0, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Zero C', 4, 0, 0, 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Zero A', 4, 0, 0, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Zero B', 4, 0, 0, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Zero C', 4, 0, 0, 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Centurion', 100, 100, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Semi', 100, 50, 0, 50);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Nuller', 100, 0, 0, 100);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Centurion', 100, 100, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Semi', 100, 50, 0, 50);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Nuller', 100, 0, 0, 100);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Club 01', 10, 10, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Club 02', 10, 9, 0, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Club 03', 10, 8, 0, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Club 04', 10, 7, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Club 05', 10, 6, 0, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Club 06', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Club 07', 10, 4, 0, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Club 08', 10, 3, 0, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'Club 09', 10, 2, 0, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Club 10', 10, 1, 0, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (11, 'Club 11', 10, 0, 0, 10);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Club 01', 10, 10, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Club 02', 10, 9, 0, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Club 03', 10, 8, 0, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Club 04', 10, 7, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Club 05', 10, 6, 0, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Club 06', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Club 07', 10, 4, 0, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Club 08', 10, 3, 0, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'Club 09', 10, 2, 0, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Club 10', 10, 1, 0, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (11, 'Club 11', 10, 0, 0, 10);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'FC 01', 20, 19, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'FC 02', 20, 18, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'FC 03', 20, 17, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'FC 04', 20, 16, 1, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'FC 05', 20, 15, 2, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'FC 06', 20, 14, 0, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'FC 07', 20, 13, 1, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'FC 08', 20, 12, 2, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'FC 09', 20, 11, 0, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'FC 10', 20, 10, 1, 10);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (11, 'FC 11', 20, 9, 2, 11);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (12, 'FC 12', 20, 8, 0, 12);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'FC 01', 20, 19, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'FC 02', 20, 18, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'FC 03', 20, 17, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'FC 04', 20, 16, 1, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'FC 05', 20, 15, 2, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'FC 06', 20, 14, 0, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'FC 07', 20, 13, 1, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'FC 08', 20, 12, 2, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'FC 09', 20, 11, 0, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'FC 10', 20, 10, 1, 10);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (11, 'FC 11', 20, 9, 2, 11);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (12, 'FC 12', 20, 8, 0, 12);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Zulu', 5, 3, 0, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Yankee', 5, 3, 0, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Xray', 5, 1, 0, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Zulu', 5, 3, 0, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Yankee', 5, 3, 0, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Xray', 5, 1, 0, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Side 01', 30, 28, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Side 02', 30, 26, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Side 03', 30, 24, 3, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Side 04', 30, 22, 4, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Side 05', 30, 20, 5, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Side 06', 30, 18, 6, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Side 07', 30, 16, 7, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Side 08', 30, 14, 8, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'Side 09', 30, 12, 9, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Side 10', 30, 10, 10, 10);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (11, 'Side 11', 30, 8, 11, 11);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (12, 'Side 12', 30, 6, 12, 12);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (13, 'Side 13', 30, 4, 13, 13);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (14, 'Side 14', 30, 2, 14, 14);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (15, 'Side 15', 30, 0, 15, 15);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Side 01', 30, 28, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Side 02', 30, 26, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Side 03', 30, 24, 3, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Side 04', 30, 22, 4, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Side 05', 30, 20, 5, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Side 06', 30, 18, 6, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Side 07', 30, 16, 7, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Side 08', 30, 14, 8, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'Side 09', 30, 12, 9, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Side 10', 30, 10, 10, 10);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (11, 'Side 11', 30, 8, 11, 11);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (12, 'Side 12', 30, 6, 12, 12);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (13, 'Side 13', 30, 4, 13, 13);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (14, 'Side 14', 30, 2, 14, 14);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (15, 'Side 15', 30, 0, 15, 15);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Draw A', 10, 0, 10, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Draw B', 10, 0, 7, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Draw C', 10, 0, 3, 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Draw A', 10, 0, 10, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Draw B', 10, 0, 7, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Draw C', 10, 0, 3, 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'W1 D6', 10, 1, 6, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'W2 D3', 10, 2, 3, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'W3 D0', 10, 3, 0, 7);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'W1 D6', 10, 1, 6, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'W2 D3', 10, 2, 3, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'W3 D0', 10, 3, 0, 7);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Leader', 10, 10, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Mid A', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Mid B', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Mid C', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Mid D', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Lower', 10, 2, 0, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Bottom A', 10, 1, 0, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Bottom B', 10, 0, 0, 10);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Leader', 10, 10, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Mid A', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Mid B', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Mid C', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Mid D', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Lower', 10, 2, 0, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Bottom A', 10, 1, 0, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Bottom B', 10, 0, 0, 10);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Prem 01', 34, 33, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Prem 02', 34, 32, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Prem 03', 34, 31, 3, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Prem 04', 34, 30, 0, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Prem 05', 34, 29, 1, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Prem 06', 34, 28, 2, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Prem 07', 34, 27, 3, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Prem 08', 34, 26, 0, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'Prem 09', 34, 25, 1, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Prem 10', 34, 24, 2, 10);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (11, 'Prem 11', 34, 23, 3, 11);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (12, 'Prem 12', 34, 22, 0, 12);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (13, 'Prem 13', 34, 21, 1, 13);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (14, 'Prem 14', 34, 20, 2, 14);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (15, 'Prem 15', 34, 19, 3, 15);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (16, 'Prem 16', 34, 18, 0, 16);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (17, 'Prem 17', 34, 17, 1, 17);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (18, 'Prem 18', 34, 16, 2, 18);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Prem 01', 34, 33, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Prem 02', 34, 32, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Prem 03', 34, 31, 3, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Prem 04', 34, 30, 0, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Prem 05', 34, 29, 1, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Prem 06', 34, 28, 2, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Prem 07', 34, 27, 3, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Prem 08', 34, 26, 0, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'Prem 09', 34, 25, 1, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Prem 10', 34, 24, 2, 10);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (11, 'Prem 11', 34, 23, 3, 11);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (12, 'Prem 12', 34, 22, 0, 12);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (13, 'Prem 13', 34, 21, 1, 13);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (14, 'Prem 14', 34, 20, 2, 14);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (15, 'Prem 15', 34, 19, 3, 15);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (16, 'Prem 16', 34, 18, 0, 16);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (17, 'Prem 17', 34, 17, 1, 17);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (18, 'Prem 18', 34, 16, 2, 18);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'EPL Club 01', 38, 37, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'EPL Club 02', 38, 36, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'EPL Club 03', 38, 35, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'EPL Club 04', 38, 34, 1, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'EPL Club 05', 38, 33, 2, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'EPL Club 06', 38, 32, 0, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'EPL Club 07', 38, 31, 1, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'EPL Club 08', 38, 30, 2, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'EPL Club 09', 38, 29, 0, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'EPL Club 10', 38, 28, 1, 10);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (11, 'EPL Club 11', 38, 27, 2, 11);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (12, 'EPL Club 12', 38, 26, 0, 12);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (13, 'EPL Club 13', 38, 25, 1, 13);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (14, 'EPL Club 14', 38, 24, 2, 14);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (15, 'EPL Club 15', 38, 23, 0, 15);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (16, 'EPL Club 16', 38, 22, 1, 16);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (17, 'EPL Club 17', 38, 21, 2, 17);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (18, 'EPL Club 18', 38, 20, 0, 18);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (19, 'EPL Club 19', 38, 19, 1, 19);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (20, 'EPL Club 20', 38, 18, 2, 20);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'EPL Club 01', 38, 37, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'EPL Club 02', 38, 36, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'EPL Club 03', 38, 35, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'EPL Club 04', 38, 34, 1, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'EPL Club 05', 38, 33, 2, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'EPL Club 06', 38, 32, 0, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'EPL Club 07', 38, 31, 1, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'EPL Club 08', 38, 30, 2, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'EPL Club 09', 38, 29, 0, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'EPL Club 10', 38, 28, 1, 10);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (11, 'EPL Club 11', 38, 27, 2, 11);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (12, 'EPL Club 12', 38, 26, 0, 12);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (13, 'EPL Club 13', 38, 25, 1, 13);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (14, 'EPL Club 14', 38, 24, 2, 14);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (15, 'EPL Club 15', 38, 23, 0, 15);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (16, 'EPL Club 16', 38, 22, 1, 16);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (17, 'EPL Club 17', 38, 21, 2, 17);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (18, 'EPL Club 18', 38, 20, 0, 18);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (19, 'EPL Club 19', 38, 19, 1, 19);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (20, 'EPL Club 20', 38, 18, 2, 20);
```
