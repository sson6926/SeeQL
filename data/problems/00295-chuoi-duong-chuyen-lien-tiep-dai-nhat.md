---
title: "Chuỗi đường chuyền liên tiếp dài nhất"
slug: "chuoi-duong-chuyen-lien-tiep-dai-nhat"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "ISLANDS AND GAPS", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Teams`

| Column Name | Type |
| :--- | :--- |
| player_id | int |
| team_name | varchar |

`player_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh cầu thủ `player_id` và tên đội bóng `team_name` mà cầu thủ đó thi đấu.

Bảng: `Passes`

| Column Name | Type |
| :--- | :--- |
| pass_from | int |
| time_stamp | varchar |
| pass_to | int |

`(pass_from, time_stamp)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một đường chuyền trong trận đấu: cầu thủ chuyền bóng `pass_from`, thời điểm thực hiện `time_stamp` (định dạng `phút:giây`), và cầu thủ nhận bóng `pass_to`.

Một đường chuyền được coi là **thành công** nếu cả cầu thủ chuyền bóng và cầu thủ nhận bóng thuộc **cùng một đội**.  
Một **chuỗi đường chuyền liên tiếp** của một đội là tập hợp các đường chuyền thành công liên tiếp nhau theo thứ tự thời gian của đội bóng đó. Nếu một đường chuyền của đội bị chặn (chuyền cho cầu thủ đội khác), chuỗi đường chuyền liên tiếp sẽ bị ngắt quãng và tính lại từ đầu.

Viết một giải pháp SQL để tìm độ dài của **chuỗi đường chuyền liên tiếp dài nhất** (`longest_streak`) cho mỗi đội bóng có ít nhất một đường chuyền thành công.

Trả về bảng kết quả gồm các cột `team_name` và `longest_streak` sắp xếp theo `team_name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Teams`:

| player_id | team_name |
| :--- | :--- |
| 1 | Arsenal |
| 2 | Arsenal |
| 3 | Arsenal |
| 4 | Chelsea |
| 5 | Chelsea |

Bảng `Passes`:

| pass_from | time_stamp | pass_to |
| :--- | :--- | :--- |
| 1 | 00:15 | 2 |
| 2 | 00:45 | 3 |
| 3 | 01:15 | 1 |
| 1 | 02:30 | 4 |
| 2 | 03:00 | 3 |
| 4 | 00:30 | 5 |
| 5 | 01:00 | 4 |

#### Kết quả đầu ra (Output):

| team_name | longest_streak |
| :--- | :--- |
| Arsenal | 3 |
| Chelsea | 2 |

#### Giải thích:
- Các đường chuyền của Arsenal theo thứ tự thời gian:
  - 00:15: Cầu thủ 1 chuyền cho 2 (cùng Arsenal) $\rightarrow$ Thành công (chuỗi = 1).
  - 00:45: Cầu thủ 2 chuyền cho 3 (cùng Arsenal) $\rightarrow$ Thành công (chuỗi = 2).
  - 01:15: Cầu thủ 3 chuyền cho 1 (cùng Arsenal) $\rightarrow$ Thành công (chuỗi = 3).
  - 02:30: Cầu thủ 1 chuyền cho 4 (Chelsea) $\rightarrow$ Bị chặn (ngắt chuỗi).
  - 03:00: Cầu thủ 2 chuyền cho 3 (cùng Arsenal) $\rightarrow$ Thành công (chuỗi mới = 1).
  - Chuỗi dài nhất của Arsenal là 3.
- Các đường chuyền của Chelsea theo thứ tự thời gian:
  - 00:30: Cầu thủ 4 chuyền cho 5 (cùng Chelsea) $\rightarrow$ Thành công (chuỗi = 1).
  - 01:00: Cầu thủ 5 chuyền cho 4 (cùng Chelsea) $\rightarrow$ Thành công (chuỗi = 2).
  - Chuỗi dài nhất của Chelsea là 2.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH PassesWithTeams AS (
    SELECT
        t1.team_name,
        p.time_stamp,
        CASE WHEN t1.team_name = t2.team_name THEN 1 ELSE 0 END AS same_team_flag
    FROM Passes p
    JOIN Teams t1 ON p.pass_from = t1.player_id
    JOIN Teams t2 ON p.pass_to = t2.player_id
),
StreakGroups AS (
    SELECT
        team_name,
        same_team_flag,
        SUM(CASE WHEN same_team_flag = 0 THEN 1 ELSE 0 END) OVER (
            PARTITION BY team_name
            ORDER BY time_stamp ASC
        ) AS group_id
    FROM PassesWithTeams
),
StreakLengths AS (
    SELECT
        team_name,
        group_id,
        COUNT(*) AS streak_length
    FROM StreakGroups
    WHERE same_team_flag = 1
    GROUP BY team_name, group_id
),
LongestStreaks AS (
    SELECT
        team_name,
        MAX(streak_length) AS longest_streak
    FROM StreakLengths
    GROUP BY team_name
)
SELECT
    team_name,
    longest_streak
FROM LongestStreaks
ORDER BY team_name ASC;
```

```sql:solution:mssql
WITH PassesWithTeams AS (
    SELECT
        t1.[team_name],
        p.[time_stamp],
        CASE WHEN t1.[team_name] = t2.[team_name] THEN 1 ELSE 0 END AS same_team_flag
    FROM [Passes] p
    JOIN [Teams] t1 ON p.[pass_from] = t1.[player_id]
    JOIN [Teams] t2 ON p.[pass_to] = t2.[player_id]
),
StreakGroups AS (
    SELECT
        team_name,
        same_team_flag,
        SUM(CASE WHEN same_team_flag = 0 THEN 1 ELSE 0 END) OVER (
            PARTITION BY team_name
            ORDER BY time_stamp ASC
        ) AS group_id
    FROM PassesWithTeams
),
StreakLengths AS (
    SELECT
        team_name,
        group_id,
        COUNT(*) AS streak_length
    FROM StreakGroups
    WHERE same_team_flag = 1
    GROUP BY team_name, group_id
),
LongestStreaks AS (
    SELECT
        team_name,
        MAX(streak_length) AS longest_streak
    FROM StreakLengths
    GROUP BY team_name
)
SELECT
    team_name,
    longest_streak
FROM LongestStreaks
ORDER BY team_name ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Teams (
    player_id INT,
    team_name VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS Passes (
    pass_from INT,
    time_stamp VARCHAR(5),
    pass_to INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Teams')
CREATE TABLE [Teams] (
    [player_id] INT,
    [team_name] VARCHAR(100)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Passes')
CREATE TABLE [Passes] (
    [pass_from] INT,
    [time_stamp] VARCHAR(5),
    [pass_to] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Arsenal');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Arsenal');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Arsenal');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Chelsea');
INSERT INTO Teams (player_id, team_name) VALUES (5, 'Chelsea');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '00:15', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '00:45', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '01:15', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '02:30', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '03:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '00:30', 5);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '01:00', 4);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Arsenal');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Arsenal');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Arsenal');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Chelsea');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (5, 'Chelsea');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '00:15', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '00:45', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '01:15', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '02:30', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '03:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '00:30', 5);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '01:00', 4);
```

```testcase:002-sample:sample:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Liverpool');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Liverpool');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Liverpool');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Liverpool');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'A');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'B');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'A');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'B');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'City');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'City');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'United');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '02:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '03:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '04:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '05:00', 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'City');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'City');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'United');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '02:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '03:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '04:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '05:00', 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Barca');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Barca');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '11:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '12:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '13:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '14:00', 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Barca');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Barca');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '11:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '12:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '13:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '14:00', 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'T1');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'T1');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'T2');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'T2');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '02:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '03:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '04:00', 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'T1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'T1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'T2');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'T2');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '02:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '03:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '04:00', 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Span');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Span');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '00:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '89:59', 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Span');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Span');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '00:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '89:59', 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (999999, 'United');
INSERT INTO Teams (player_id, team_name) VALUES (888888, 'United');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (999999, '10:00', 888888);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (888888, '11:00', 999999);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (999999, 'United');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (888888, 'United');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (999999, '10:00', 888888);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (888888, '11:00', 999999);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Zeta');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Zeta');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Alpha');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Alpha');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '10:00', 4);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Zeta');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Zeta');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Alpha');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Alpha');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '10:00', 4);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'LateBoom');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'LateBoom');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Opponent');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '20:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '70:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '71:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '72:00', 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'LateBoom');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'LateBoom');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Opponent');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '20:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '70:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '71:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '72:00', 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'EarlyBoom');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'EarlyBoom');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Opponent');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '05:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '06:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '07:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '20:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '30:00', 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'EarlyBoom');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'EarlyBoom');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Opponent');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '05:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '06:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '07:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '20:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '30:00', 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Single');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Single');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Single');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Single');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Red');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Red');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Blue');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Blue');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '02:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '03:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '04:00', 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Red');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Red');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Blue');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Blue');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '02:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '03:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '04:00', 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'A');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'A');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'B');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'B');
INSERT INTO Teams (player_id, team_name) VALUES (5, 'C');
INSERT INTO Teams (player_id, team_name) VALUES (6, 'C');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '02:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '03:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '04:00', 6);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '05:00', 6);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '06:00', 6);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'A');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'A');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'B');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'B');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (5, 'C');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (6, 'C');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '02:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '03:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '04:00', 6);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '05:00', 6);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '06:00', 6);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Solo');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '11:00', 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Solo');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '11:00', 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'TikiTaka');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'TikiTaka');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '02:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '03:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '04:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '05:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '06:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '07:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '08:00', 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'TikiTaka');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'TikiTaka');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '02:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '03:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '04:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '05:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '06:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '07:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '08:00', 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'T1');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'T1');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Enemy');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '02:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '03:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '04:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '05:00', 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'T1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'T1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Enemy');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '02:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '03:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '04:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '05:00', 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Real Madrid CF');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Real Madrid CF');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '11:00', 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Real Madrid CF');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Real Madrid CF');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '11:00', 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'X');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'X');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Y');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '02:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '03:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '04:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '05:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '06:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '07:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '08:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '09:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'X');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'X');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Y');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '02:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '03:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '04:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '05:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '06:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '07:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '08:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '09:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Side1');
INSERT INTO Teams (player_id, team_name) VALUES (11, 'Side1');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 11);
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Side2');
INSERT INTO Teams (player_id, team_name) VALUES (12, 'Side2');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '10:00', 12);
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Side3');
INSERT INTO Teams (player_id, team_name) VALUES (13, 'Side3');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '10:00', 13);
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Side4');
INSERT INTO Teams (player_id, team_name) VALUES (14, 'Side4');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '10:00', 14);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Side1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (11, 'Side1');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 11);
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Side2');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (12, 'Side2');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '10:00', 12);
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Side3');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (13, 'Side3');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '10:00', 13);
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Side4');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (14, 'Side4');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '10:00', 14);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'LongTeam');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'LongTeam');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '02:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '04:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '06:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '08:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '12:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '14:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '16:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '18:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '20:00', 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'LongTeam');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'LongTeam');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '02:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '04:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '06:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '08:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '12:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '14:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '16:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '18:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '20:00', 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'T1');
INSERT INTO Teams (player_id, team_name) VALUES (11, 'T1');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'T2');
INSERT INTO Teams (player_id, team_name) VALUES (12, 'T2');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'T3');
INSERT INTO Teams (player_id, team_name) VALUES (13, 'T3');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'T4');
INSERT INTO Teams (player_id, team_name) VALUES (14, 'T4');
INSERT INTO Teams (player_id, team_name) VALUES (5, 'T5');
INSERT INTO Teams (player_id, team_name) VALUES (15, 'T5');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 11);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '10:00', 12);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '11:00', 12);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '10:00', 13);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '11:00', 13);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '12:00', 13);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '10:00', 14);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '11:00', 14);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '12:00', 14);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '13:00', 14);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '10:00', 15);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '11:00', 15);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '12:00', 15);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '13:00', 15);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (5, '14:00', 15);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'T1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (11, 'T1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'T2');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (12, 'T2');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'T3');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (13, 'T3');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'T4');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (14, 'T4');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (5, 'T5');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (15, 'T5');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 11);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '10:00', 12);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '11:00', 12);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '10:00', 13);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '11:00', 13);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '12:00', 13);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '10:00', 14);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '11:00', 14);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '12:00', 14);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '13:00', 14);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '10:00', 15);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '11:00', 15);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '12:00', 15);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '13:00', 15);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (5, '14:00', 15);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Team1');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Team0');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Team1');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Team0');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '03:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '06:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '09:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '12:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '15:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '18:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '21:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '24:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '27:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '30:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '33:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '36:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '39:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '42:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '45:00', 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Team1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Team0');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Team1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Team0');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '03:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '06:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '09:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '12:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '15:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '18:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '21:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '24:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '27:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '30:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '33:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '36:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '39:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '42:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '45:00', 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Squad A');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Squad A');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Squad B');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Squad B');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '02:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '04:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '06:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '08:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '12:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '14:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '16:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '18:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '20:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '22:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '24:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '26:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '28:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '30:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '32:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '34:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '36:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '38:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '40:00', 4);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Squad A');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Squad A');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Squad B');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Squad B');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '02:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '04:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '06:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '08:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '12:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '14:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '16:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '18:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '20:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '22:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '24:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '26:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '28:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '30:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '32:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '34:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '36:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '38:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '40:00', 4);
```
