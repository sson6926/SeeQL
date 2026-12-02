---
title: "Chuỗi trận thắng liên tiếp dài nhất"
slug: "chuoi-tran-thang-lien-tiep-dai-nhat"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Matches`

| Column Name | Type |
| :--- | :--- |
| player_id | int |
| match_day | date |
| result | varchar |

`(player_id, match_day)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về kết quả của một trận đấu mà người chơi `player_id` đã thi đấu vào ngày `match_day`.  
Cột `result` nhận một trong ba giá trị: `'Win'` (thắng), `'Draw'` (hòa), hoặc `'Lose'` (thua).  
Mỗi người chơi thi đấu tối đa một trận mỗi ngày.

Một **chuỗi trận thắng liên tiếp** (`winning streak`) là số trận thắng liên tiếp nhau của một người chơi theo thứ tự ngày thi đấu mà không bị ngắt quãng bởi bất kỳ trận hòa hay trận thua nào.  
Nếu một người chơi chưa từng thắng trận nào, chuỗi trận thắng liên tiếp dài nhất của họ là `0`.

Viết một giải pháp SQL để báo cáo mã người chơi `player_id` và số trận trong chuỗi trận thắng liên tiếp dài nhất (`longest_streak`) của từng người chơi.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Matches`:

| player_id | match_day | result |
| :--- | :--- | :--- |
| 1 | 2022-01-17 | Win |
| 1 | 2022-01-18 | Win |
| 1 | 2022-01-25 | Win |
| 1 | 2022-01-31 | Draw |
| 1 | 2022-02-08 | Win |
| 2 | 2022-02-06 | Lose |
| 2 | 2022-02-08 | Lose |
| 3 | 2022-03-30 | Win |

#### Kết quả đầu ra (Output):

| player_id | longest_streak |
| :--- | :--- |
| 1 | 3 |
| 2 | 0 |
| 3 | 1 |

#### Giải thích:

- Người chơi 1:
  - 3 trận thắng liên tiếp (2022-01-17, 2022-01-18, 2022-01-25).
  - Trận tiếp theo là hòa (2022-01-31) làm ngắt chuỗi thắng.
  - Trận sau đó là thắng (2022-02-08), tạo chuỗi mới có độ dài 1.
  - Chuỗi dài nhất của người chơi 1 là 3.
- Người chơi 2:
  - Cả 2 trận đều thua. Không có trận thắng nào nên chuỗi dài nhất là 0.
- Người chơi 3:
  - Chỉ thi đấu 1 trận và thắng trận đó nên chuỗi dài nhất là 1.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Ordered AS (
    SELECT
        player_id,
        match_day,
        result,
        ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY match_day ASC) AS rn_all,
        ROW_NUMBER() OVER (PARTITION BY player_id, result ORDER BY match_day ASC) AS rn_res
    FROM Matches
),
Streaks AS (
    SELECT
        player_id,
        COUNT(*) AS win_len
    FROM Ordered
    WHERE result = 'Win'
    GROUP BY player_id, (rn_all - rn_res)
),
MaxStreaks AS (
    SELECT player_id, MAX(win_len) AS longest_streak
    FROM Streaks
    GROUP BY player_id
)
SELECT
    p.player_id,
    COALESCE(m.longest_streak, 0) AS longest_streak
FROM (SELECT DISTINCT player_id FROM Matches) p
LEFT JOIN MaxStreaks m ON p.player_id = m.player_id;
```

```sql:solution:mssql
WITH Ordered AS (
    SELECT
        [player_id],
        [match_day],
        [result],
        ROW_NUMBER() OVER (PARTITION BY [player_id] ORDER BY [match_day] ASC) AS rn_all,
        ROW_NUMBER() OVER (PARTITION BY [player_id], [result] ORDER BY [match_day] ASC) AS rn_res
    FROM [Matches]
),
Streaks AS (
    SELECT
        [player_id],
        COUNT(*) AS win_len
    FROM Ordered
    WHERE [result] = 'Win'
    GROUP BY [player_id], (rn_all - rn_res)
),
MaxStreaks AS (
    SELECT [player_id], MAX(win_len) AS longest_streak
    FROM Streaks
    GROUP BY [player_id]
)
SELECT
    p.[player_id],
    COALESCE(m.longest_streak, 0) AS longest_streak
FROM (SELECT DISTINCT [player_id] FROM [Matches]) p
LEFT JOIN MaxStreaks m ON p.[player_id] = m.[player_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Matches (
    player_id INT,
    match_day DATE,
    result VARCHAR(20)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Matches')
CREATE TABLE [Matches] (
    [player_id] INT,
    [match_day] DATE,
    [result] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-17', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-18', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-25', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-31', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-02-08', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-02-06', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-02-08', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (3, '2022-03-30', 'Win');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-17', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-18', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-25', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-31', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-02-08', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-02-06', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-02-08', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (3, '2022-03-30', 'Win');
```

```testcase:002-sample:sample:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Lose');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Lose');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Win');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Win');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Draw');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Draw');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Lose');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Lose');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-05', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-06', 'Win');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-05', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-06', 'Win');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-05', 'Win');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-05', 'Win');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-10', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-05', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-10', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-05', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-01-02', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-01-03', 'Win');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-01-02', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-01-03', 'Win');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (999999, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (999999, '2022-01-02', 'Win');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (999999, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (999999, '2022-01-02', 'Win');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-05', 'Lose');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-05', 'Lose');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-05', 'Win');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-05', 'Win');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-01-01', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (3, '2022-01-01', 'Lose');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-01-01', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (3, '2022-01-01', 'Lose');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-05', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-06', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-07', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-08', 'Win');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-05', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-06', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-07', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-08', 'Win');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2020-12-31', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2021-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2020-12-31', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2021-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Draw');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Draw');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (42, '2022-05-01', 'Win');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (42, '2022-05-01', 'Win');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (42, '2022-05-01', 'Draw');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (42, '2022-05-01', 'Draw');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (42, '2022-05-01', 'Lose');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (42, '2022-05-01', 'Lose');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-04', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-05', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-06', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-07', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-08', 'Win');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-04', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-05', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-06', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-07', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-08', 'Win');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (3, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (4, '2022-01-01', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (2, '2022-01-02', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (3, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (3, '2022-01-03', 'Win');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (3, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (4, '2022-01-01', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (2, '2022-01-02', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (3, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (3, '2022-01-03', 'Win');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (5, '2022-01-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (5, '2022-01-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (5, '2022-01-03', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (5, '2022-01-04', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (5, '2022-01-05', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (5, '2022-01-06', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (5, '2022-01-07', 'Win');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (5, '2022-01-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (5, '2022-01-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (5, '2022-01-03', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (5, '2022-01-04', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (5, '2022-01-05', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (5, '2022-01-06', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (5, '2022-01-07', 'Win');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-01', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-02', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (1, '2022-01-03', 'Lose');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-01', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-02', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (1, '2022-01-03', 'Lose');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Matches (player_id, match_day, result) VALUES (10, '2022-03-01', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (10, '2022-03-02', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (10, '2022-03-03', 'Lose');
INSERT INTO Matches (player_id, match_day, result) VALUES (10, '2022-03-04', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (10, '2022-03-05', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (10, '2022-03-06', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (10, '2022-03-07', 'Win');
INSERT INTO Matches (player_id, match_day, result) VALUES (20, '2022-03-01', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (20, '2022-03-02', 'Draw');
INSERT INTO Matches (player_id, match_day, result) VALUES (30, '2022-03-01', 'Win');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (10, '2022-03-01', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (10, '2022-03-02', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (10, '2022-03-03', 'Lose');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (10, '2022-03-04', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (10, '2022-03-05', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (10, '2022-03-06', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (10, '2022-03-07', 'Win');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (20, '2022-03-01', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (20, '2022-03-02', 'Draw');
INSERT INTO [Matches] ([player_id], [match_day], [result]) VALUES (30, '2022-03-01', 'Win');
```
