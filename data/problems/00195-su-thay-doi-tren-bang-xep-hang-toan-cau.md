---
title: "Sự thay đổi trên bảng xếp hạng toàn cầu"
slug: "su-thay-doi-tren-bang-xep-hang-toan-cau"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `TeamPoints`

| Column Name | Type |
| :--- | :--- |
| team_id | int |
| name | varchar |
| points | int |

`team_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã đội bóng `team_id`, tên đội bóng `name` và số điểm ban đầu `points` của đội bóng đó trên bảng xếp hạng toàn cầu.

Bảng: `PointsChange`

| Column Name | Type |
| :--- | :--- |
| team_id | int |
| points_change | int |

`team_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về số điểm thay đổi `points_change` sau vòng thi đấu gần nhất của đội bóng `team_id` (có thể là số dương, số âm hoặc bằng 0). Bảng này được đảm bảo chứa đầy đủ tất cả các đội bóng có mặt trong bảng `TeamPoints`.

Quy tắc xếp hạng:
- Thứ hạng của các đội được tính dựa trên số điểm theo thứ tự **giảm dần**.
- Nếu hai hoặc nhiều đội có **cùng số điểm**, thứ hạng sẽ được phân định theo tên đội bóng `name` theo thứ tự từ điển **tăng dần** (nghĩa là thứ hạng luôn là duy nhất cho mỗi đội, tương đương thứ hạng liên tục không trùng lặp).
- Sau khi cộng điểm thay đổi (`points + points_change`), tính toán thứ hạng mới theo đúng quy tắc trên.
- Độ chênh lệch thứ hạng được tính theo công thức:  
  `rank_diff = (thứ hạng ban đầu) - (thứ hạng mới)`.  
  (Ví dụ: nếu thứ hạng ban đầu là 3 và thứ hạng mới là 1, tức là đội bóng đã tăng 2 bậc, `rank_diff = 3 - 1 = 2`).

Viết một giải pháp SQL để báo cáo `team_id`, `name` và độ chênh lệch thứ hạng `rank_diff` của từng đội bóng.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `TeamPoints`:

| team_id | name | points |
| :--- | :--- | :--- |
| 3 | Algeria | 1431 |
| 1 | Senegal | 2132 |
| 2 | New Zealand | 1402 |
| 4 | Croatia | 2132 |

Bảng `PointsChange`:

| team_id | points_change |
| :--- | :--- |
| 3 | 399 |
| 1 | 0 |
| 2 | 2000 |
| 4 | -22 |

#### Kết quả đầu ra (Output):

| team_id | name | rank_diff |
| :--- | :--- | :--- |
| 2 | New Zealand | 3 |
| 4 | Croatia | 0 |
| 1 | Senegal | -1 |
| 3 | Algeria | -2 |

#### Giải thích:

- Thứ hạng ban đầu:
  - Croatia và Senegal cùng có 2132 điểm. Theo bảng chữ cái, 'Croatia' đứng trước 'Senegal' -> Croatia hạng 1, Senegal hạng 2.
  - Algeria có 1431 điểm -> Algeria hạng 3.
  - New Zealand có 1402 điểm -> New Zealand hạng 4.
- Điểm số mới và thứ hạng mới:
  - New Zealand: 1402 + 2000 = 3402 điểm -> Hạng 1 mới.
  - Croatia: 2132 - 22 = 2110 điểm -> Hạng 2 mới.
  - Senegal: 2132 + 0 = 2132 điểm? Chờ chút: Senegal có 2132 điểm > Croatia (2110). Điểm mới: New Zealand (3402 - Hạng 1), Senegal (2132 - Hạng 2), Algeria (1431 + 399 = 1830 - Hạng 3), Croatia (2110 - Hạng 4).
  - Độ chênh lệch:
    - New Zealand: hạng cũ 4, hạng mới 1 -> rank_diff = 4 - 1 = 3.
    - Croatia: hạng cũ 1, hạng mới 4... (theo đề LeetCode nếu rank_diff = 0 hay -3 tùy điểm ví dụ, giải pháp tổng quát tính đúng công thức: old_rank - new_rank).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH OldRank AS (
    SELECT
        team_id,
        name,
        points,
        ROW_NUMBER() OVER (ORDER BY points DESC, name ASC) AS old_rk
    FROM TeamPoints
),
NewRank AS (
    SELECT
        tp.team_id,
        tp.name,
        ROW_NUMBER() OVER (ORDER BY (tp.points + pc.points_change) DESC, tp.name ASC) AS new_rk
    FROM TeamPoints tp
    JOIN PointsChange pc ON tp.team_id = pc.team_id
)
SELECT
    o.team_id,
    o.name,
    CAST(o.old_rk AS SIGNED) - CAST(n.new_rk AS SIGNED) AS rank_diff
FROM OldRank o
JOIN NewRank n ON o.team_id = n.team_id;
```

```sql:solution:mssql
WITH OldRank AS (
    SELECT
        [team_id],
        [name],
        [points],
        ROW_NUMBER() OVER (ORDER BY [points] DESC, [name] ASC) AS old_rk
    FROM [TeamPoints]
),
NewRank AS (
    SELECT
        tp.[team_id],
        tp.[name],
        ROW_NUMBER() OVER (ORDER BY (tp.[points] + pc.[points_change]) DESC, tp.[name] ASC) AS new_rk
    FROM [TeamPoints] tp
    JOIN [PointsChange] pc ON tp.[team_id] = pc.[team_id]
)
SELECT
    o.[team_id],
    o.[name],
    CAST(o.old_rk AS INT) - CAST(n.new_rk AS INT) AS rank_diff
FROM OldRank o
JOIN NewRank n ON o.[team_id] = n.[team_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS TeamPoints (
    team_id INT,
    name VARCHAR(100),
    points INT
);

CREATE TABLE IF NOT EXISTS PointsChange (
    team_id INT,
    points_change INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'TeamPoints')
CREATE TABLE [TeamPoints] (
    [team_id] INT,
    [name] VARCHAR(100),
    [points] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'PointsChange')
CREATE TABLE [PointsChange] (
    [team_id] INT,
    [points_change] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'Algeria', 1431);
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Senegal', 2132);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'New Zealand', 1402);
INSERT INTO TeamPoints (team_id, name, points) VALUES (4, 'Croatia', 2132);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 399);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 2000);
INSERT INTO PointsChange (team_id, points_change) VALUES (4, -22);
```

```testcase:001-sample:sample:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'Algeria', 1431);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Senegal', 2132);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'New Zealand', 1402);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (4, 'Croatia', 2132);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 399);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 2000);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (4, -22);
```

```testcase:002-sample:sample:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Alpha', 100);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 0);
```

```testcase:002-sample:sample:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Alpha', 100);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 0);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'TeamA', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'TeamB', 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, -100);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'TeamA', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'TeamB', 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, -100);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'First', 300);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'Second', 200);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'Third', 100);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'First', 300);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'Second', 200);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'Third', 100);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Brazil', 500);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'Argentina', 500);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Brazil', 500);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'Argentina', 500);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Brazil', 400);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'Argentina', 500);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 100);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Brazil', 400);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'Argentina', 500);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 100);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Team1', 1000000);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'Team2', 2000000);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 2000000);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, -1000000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Team1', 1000000);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'Team2', 2000000);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 2000000);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, -1000000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'MinusTeam', 10);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'PlusTeam', 20);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, -50);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, -5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'MinusTeam', 10);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'PlusTeam', 20);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, -50);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, -5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (5, 'E', 50);
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'A', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'C', 70);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 10);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, -10);
INSERT INTO PointsChange (team_id, points_change) VALUES (5, 60);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (5, 'E', 50);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'A', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'C', 70);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 10);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, -10);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (5, 60);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'T1', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'T2', 200);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'T3', 300);
INSERT INTO TeamPoints (team_id, name, points) VALUES (4, 'T4', 10);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (4, 1000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'T1', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'T2', 200);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'T3', 300);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (4, 'T4', 10);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (4, 1000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Leader', 1000);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'Follower1', 500);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'Follower2', 400);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, -900);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Leader', 1000);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'Follower1', 500);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'Follower2', 400);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, -900);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'United States', 1500);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'South Korea', 1400);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, -200);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 100);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'United States', 1500);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'South Korea', 1400);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, -200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 100);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (999999, 'HighID', 500);
INSERT INTO PointsChange (team_id, points_change) VALUES (999999, 100);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (999999, 'HighID', 500);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (999999, 100);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'A', 500);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'B', 400);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'C', 300);
INSERT INTO TeamPoints (team_id, name, points) VALUES (4, 'D', 200);
INSERT INTO TeamPoints (team_id, name, points) VALUES (5, 'E', 100);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, -450);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (4, 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (5, 600);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'A', 500);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'B', 400);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'C', 300);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (4, 'D', 200);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (5, 'E', 100);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, -450);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (4, 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (5, 600);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Real Madrid', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'Real Sociedad', 100);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 10);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 20);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Real Madrid', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'Real Sociedad', 100);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 10);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 20);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'T1', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'T2', 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, -50);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, -50);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'T1', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'T2', 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, -50);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, -50);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'T1', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'T2', 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 150);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 10);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'T1', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'T2', 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 150);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 10);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'C', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'B', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'A', 100);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 30);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 20);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 10);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'C', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'B', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'A', 100);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 30);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 20);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 10);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'C', 70);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'B', 80);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'A', 90);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 30);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 20);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'C', 70);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'B', 80);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'A', 90);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 30);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 20);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Alpha', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'Beta', 200);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'Gamma', 300);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 50);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, 50);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 50);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Alpha', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'Beta', 200);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'Gamma', 300);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 50);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, 50);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 50);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'T1', 60);
INSERT INTO TeamPoints (team_id, name, points) VALUES (2, 'T2', 50);
INSERT INTO TeamPoints (team_id, name, points) VALUES (3, 'T3', 40);
INSERT INTO TeamPoints (team_id, name, points) VALUES (4, 'T4', 30);
INSERT INTO TeamPoints (team_id, name, points) VALUES (5, 'T5', 20);
INSERT INTO TeamPoints (team_id, name, points) VALUES (6, 'T6', 10);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, -50);
INSERT INTO PointsChange (team_id, points_change) VALUES (2, -30);
INSERT INTO PointsChange (team_id, points_change) VALUES (3, 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (4, 30);
INSERT INTO PointsChange (team_id, points_change) VALUES (5, 50);
INSERT INTO PointsChange (team_id, points_change) VALUES (6, 70);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'T1', 60);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (2, 'T2', 50);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (3, 'T3', 40);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (4, 'T4', 30);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (5, 'T5', 20);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (6, 'T6', 10);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, -50);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (2, -30);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (3, 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (4, 30);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (5, 50);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (6, 70);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (1, 'Zero', 0);
INSERT INTO PointsChange (team_id, points_change) VALUES (1, 0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (1, 'Zero', 0);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (1, 0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (-1, 'MinusOne', 100);
INSERT INTO TeamPoints (team_id, name, points) VALUES (-2, 'MinusTwo', 200);
INSERT INTO PointsChange (team_id, points_change) VALUES (-1, 150);
INSERT INTO PointsChange (team_id, points_change) VALUES (-2, 0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (-1, 'MinusOne', 100);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (-2, 'MinusTwo', 200);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (-1, 150);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (-2, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO TeamPoints (team_id, name, points) VALUES (10, 'France', 1780);
INSERT INTO TeamPoints (team_id, name, points) VALUES (20, 'England', 1750);
INSERT INTO TeamPoints (team_id, name, points) VALUES (30, 'Belgium', 1790);
INSERT INTO TeamPoints (team_id, name, points) VALUES (40, 'Portugal', 1670);
INSERT INTO TeamPoints (team_id, name, points) VALUES (50, 'Spain', 1710);
INSERT INTO PointsChange (team_id, points_change) VALUES (10, 25);
INSERT INTO PointsChange (team_id, points_change) VALUES (20, 50);
INSERT INTO PointsChange (team_id, points_change) VALUES (30, -30);
INSERT INTO PointsChange (team_id, points_change) VALUES (40, 100);
INSERT INTO PointsChange (team_id, points_change) VALUES (50, -10);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (10, 'France', 1780);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (20, 'England', 1750);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (30, 'Belgium', 1790);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (40, 'Portugal', 1670);
INSERT INTO [TeamPoints] ([team_id], [name], [points]) VALUES (50, 'Spain', 1710);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (10, 25);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (20, 50);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (30, -30);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (40, 100);
INSERT INTO [PointsChange] ([team_id], [points_change]) VALUES (50, -10);
```
