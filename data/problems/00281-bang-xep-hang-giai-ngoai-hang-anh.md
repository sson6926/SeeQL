---
title: "Bảng xếp hạng Giải Ngoại hạng Anh"
slug: "bang-xep-hang-giai-ngoai-hang-anh"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "RANK"]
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
Mỗi dòng chứa mã định danh đội bóng, tên đội bóng, số trận đã đấu, số trận thắng, số trận hòa và số trận thua.

Viết một giải pháp SQL để tính tổng điểm (**points**) và xếp hạng (**position**) của mỗi đội bóng trong giải đấu. Điểm số được tính theo quy tắc sau:
- Thắng (`wins`): được tính `3` điểm.
- Hòa (`draws`): được tính `1` điểm.
- Thua (`losses`): được tính `0` điểm.

Thứ hạng được xác định theo tổng điểm giảm dần bằng hàm xếp hạng `RANK()`: các đội có cùng số điểm sẽ có cùng thứ hạng và thứ hạng tiếp theo sau các đội đồng hạng sẽ bị nhảy bậc (ví dụ: nếu hai đội cùng xếp hạng 1 thì đội tiếp theo sẽ xếp hạng 3).

Trả về bảng kết quả gồm các cột `team_id`, `team_name`, `points`, và `position` sắp xếp theo `points` **giảm dần**, sau đó theo `team_name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `TeamStats`:

| team_id | team_name | matches_played | wins | draws | losses |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Manchester City | 10 | 6 | 2 | 2 |
| 2 | Liverpool | 10 | 6 | 2 | 2 |
| 3 | Chelsea | 10 | 5 | 3 | 2 |
| 4 | Arsenal | 10 | 4 | 4 | 2 |
| 5 | Tottenham | 10 | 3 | 5 | 2 |

#### Kết quả đầu ra (Output):

| team_id | team_name | points | position |
| :--- | :--- | :--- | :--- |
| 1 | Manchester City | 20 | 1 |
| 2 | Liverpool | 20 | 1 |
| 3 | Chelsea | 18 | 3 |
| 4 | Arsenal | 16 | 4 |
| 5 | Tottenham | 14 | 5 |

#### Giải thích:
- Manchester City có 6 trận thắng và 2 trận hòa: `6 * 3 + 2 = 20` điểm.
- Liverpool có 6 trận thắng và 2 trận hòa: `6 * 3 + 2 = 20` điểm.
- Cả hai đội Manchester City và Liverpool cùng đạt 20 điểm nên đều có thứ hạng 1 (`position = 1`).
- Chelsea có 5 thắng, 3 hòa: `5 * 3 + 3 = 18` điểm, do có 2 đội đồng hạng 1 nên Chelsea xếp hạng 3 (`position = 3`).
- Arsenal đạt 16 điểm, xếp hạng 4.
- Tottenham đạt 14 điểm, xếp hạng 5.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    team_id,
    team_name,
    wins * 3 + draws AS points,
    RANK() OVER (ORDER BY wins * 3 + draws DESC) AS position
FROM TeamStats
ORDER BY points DESC, team_name ASC;
```

```sql:solution:mssql
SELECT
    [team_id],
    [team_name],
    [wins] * 3 + [draws] AS points,
    RANK() OVER (ORDER BY [wins] * 3 + [draws] DESC) AS position
FROM [TeamStats]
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
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Manchester City', 10, 6, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Liverpool', 10, 6, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Chelsea', 10, 5, 3, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Arsenal', 10, 4, 4, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Tottenham', 10, 3, 5, 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Manchester City', 10, 6, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Liverpool', 10, 6, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Chelsea', 10, 5, 3, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Arsenal', 10, 4, 4, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Tottenham', 10, 3, 5, 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Aston Villa', 5, 5, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (20, 'Brighton', 5, 0, 5, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (30, 'Burnley', 5, 0, 0, 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Aston Villa', 5, 5, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (20, 'Brighton', 5, 0, 5, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (30, 'Burnley', 5, 0, 0, 5);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'OnlyTeam', 38, 38, 0, 0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'OnlyTeam', 38, 38, 0, 0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Team A', 10, 0, 0, 10);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Team B', 10, 0, 0, 10);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Team A', 10, 0, 0, 10);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Team B', 10, 0, 0, 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Team A', 5, 3, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Team B', 5, 3, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Team C', 5, 3, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Team D', 5, 1, 0, 4);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Team A', 5, 3, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Team B', 5, 3, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Team C', 5, 3, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Team D', 5, 1, 0, 4);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Alpha', 6, 2, 0, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Beta', 6, 1, 3, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Gamma', 6, 0, 6, 0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Alpha', 6, 2, 0, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Beta', 6, 1, 3, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Gamma', 6, 0, 6, 0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (101, 'Zenith', 38, 35, 3, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (102, 'Nadir', 38, 0, 1, 37);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (101, 'Zenith', 38, 35, 3, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (102, 'Nadir', 38, 0, 1, 37);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Zeta FC', 10, 5, 0, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Apex FC', 10, 5, 0, 5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Zeta FC', 10, 5, 0, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Apex FC', 10, 5, 0, 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Draw King 1', 10, 0, 10, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Draw King 2', 8, 0, 8, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Draw King 3', 6, 0, 6, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Draw King 1', 10, 0, 10, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Draw King 2', 8, 0, 8, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Draw King 3', 6, 0, 6, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Club 1', 15, 14, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Club 2', 15, 13, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Club 3', 15, 12, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Club 4', 15, 11, 1, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Club 5', 15, 10, 2, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Club 6', 15, 9, 0, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Club 7', 15, 8, 1, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Club 8', 15, 7, 2, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'Club 9', 15, 6, 0, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Club 10', 15, 5, 1, 10);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Club 1', 15, 14, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Club 2', 15, 13, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Club 3', 15, 12, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Club 4', 15, 11, 1, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Club 5', 15, 10, 2, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Club 6', 15, 9, 0, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Club 7', 15, 8, 1, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Club 8', 15, 7, 2, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'Club 9', 15, 6, 0, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Club 10', 15, 5, 1, 10);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Leader', 10, 10, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Runner-up', 10, 7, 0, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Bottom A', 10, 0, 2, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Bottom B', 10, 0, 2, 8);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Leader', 10, 10, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Runner-up', 10, 7, 0, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Bottom A', 10, 0, 2, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Bottom B', 10, 0, 2, 8);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Home', 1, 1, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Away', 1, 0, 0, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Home', 1, 1, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Away', 1, 0, 0, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Top', 10, 8, 1, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Second X', 10, 6, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Second Y', 10, 6, 2, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Fourth', 10, 5, 0, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Top', 10, 8, 1, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Second X', 10, 6, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Second Y', 10, 6, 2, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Fourth', 10, 5, 0, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'T1', 10, 3, 3, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'T2', 10, 4, 0, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'T3', 10, 2, 6, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'T1', 10, 3, 3, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'T2', 10, 4, 0, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'T3', 10, 2, 6, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Team 1', 12, 10, 0, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Team 2', 12, 10, 0, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Team 3', 12, 6, 2, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Team 4', 12, 6, 2, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Team 5', 12, 3, 1, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Team 6', 12, 3, 1, 8);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Team 1', 12, 10, 0, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Team 2', 12, 10, 0, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Team 3', 12, 6, 2, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Team 4', 12, 6, 2, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Team 5', 12, 3, 1, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Team 6', 12, 3, 1, 8);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (999999, 'United 99', 20, 15, 2, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (888888, 'City 88', 20, 14, 5, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (999999, 'United 99', 20, 15, 2, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (888888, 'City 88', 20, 14, 5, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Unplayed FC', 0, 0, 0, 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Unplayed FC', 0, 0, 0, 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'First', 10, 4, 0, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Second', 10, 3, 0, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Third', 10, 2, 0, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Fourth', 10, 1, 0, 9);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'First', 10, 4, 0, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Second', 10, 3, 0, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Third', 10, 2, 0, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Fourth', 10, 1, 0, 9);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Club A', 20, 5, 1, 14);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Club B', 20, 5, 2, 13);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Club C', 20, 5, 3, 12);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Club D', 20, 5, 4, 11);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Club E', 20, 5, 5, 10);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Club F', 20, 5, 6, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Club G', 20, 5, 7, 8);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Club A', 20, 5, 1, 14);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Club B', 20, 5, 2, 13);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Club C', 20, 5, 3, 12);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Club D', 20, 5, 4, 11);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Club E', 20, 5, 5, 10);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Club F', 20, 5, 6, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Club G', 20, 5, 7, 8);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Wolverhampton Wanderers Football Club', 10, 4, 3, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Brighton and Hove Albion Football Club', 10, 4, 3, 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Wolverhampton Wanderers Football Club', 10, 4, 3, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Brighton and Hove Albion Football Club', 10, 4, 3, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'D', 1, 1, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'C', 1, 1, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'B', 1, 1, 0, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'A', 1, 1, 0, 0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'D', 1, 1, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'C', 1, 1, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'B', 1, 1, 0, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'A', 1, 1, 0, 0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Team A', 5, 2, 3, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Team B', 5, 2, 2, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Team C', 5, 2, 1, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Team D', 5, 1, 3, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Team E', 5, 1, 2, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Team A', 5, 2, 3, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Team B', 5, 2, 2, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Team C', 5, 2, 1, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Team D', 5, 1, 3, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Team E', 5, 1, 2, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (1, 'Squad 01', 22, 1, 20, 1);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (2, 'Squad 02', 22, 2, 18, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (3, 'Squad 03', 22, 3, 16, 3);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (4, 'Squad 04', 22, 4, 14, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (5, 'Squad 05', 22, 5, 12, 5);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (6, 'Squad 06', 22, 6, 10, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (7, 'Squad 07', 22, 7, 8, 7);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (8, 'Squad 08', 22, 8, 6, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (9, 'Squad 09', 22, 9, 4, 9);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Squad 10', 22, 10, 2, 10);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (11, 'Squad 11', 22, 11, 0, 11);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (12, 'Squad 12', 22, 12, 0, 12);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (1, 'Squad 01', 22, 1, 20, 1);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (2, 'Squad 02', 22, 2, 18, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (3, 'Squad 03', 22, 3, 16, 3);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (4, 'Squad 04', 22, 4, 14, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (5, 'Squad 05', 22, 5, 12, 5);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (6, 'Squad 06', 22, 6, 10, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (7, 'Squad 07', 22, 7, 8, 7);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (8, 'Squad 08', 22, 8, 6, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (9, 'Squad 09', 22, 9, 4, 9);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Squad 10', 22, 10, 2, 10);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (11, 'Squad 11', 22, 11, 0, 11);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (12, 'Squad 12', 22, 12, 0, 12);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (10, 'Zebra', 10, 1, 1, 8);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (20, 'Yak', 10, 2, 2, 6);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (30, 'Wolf', 10, 3, 3, 4);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (40, 'Viper', 10, 4, 4, 2);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (50, 'Tiger', 10, 5, 5, 0);
INSERT INTO TeamStats (team_id, team_name, matches_played, wins, draws, losses) VALUES (60, 'Lion', 10, 5, 5, 0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (10, 'Zebra', 10, 1, 1, 8);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (20, 'Yak', 10, 2, 2, 6);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (30, 'Wolf', 10, 3, 3, 4);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (40, 'Viper', 10, 4, 4, 2);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (50, 'Tiger', 10, 5, 5, 0);
INSERT INTO [TeamStats] ([team_id], [team_name], [matches_played], [wins], [draws], [losses]) VALUES (60, 'Lion', 10, 5, 5, 0);
```
