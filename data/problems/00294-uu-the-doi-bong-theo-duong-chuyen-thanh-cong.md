---
title: "Ưu thế đội bóng theo đường chuyền thành công"
slug: "uu-the-doi-bong-theo-duong-chuyen-thanh-cong"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Teams`

| Column Name | Type |
| :--- | :--- |
| player_id | int |
| team_name | varchar |

`player_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin định danh cầu thủ `player_id` và tên đội bóng `team_name` mà cầu thủ đó thi đấu.

Bảng: `Passes`

| Column Name | Type |
| :--- | :--- |
| pass_from | int |
| time_stamp | varchar |
| pass_to | int |

`(pass_from, time_stamp)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một đường chuyền trong trận đấu: cầu thủ chuyền bóng `pass_from`, thời điểm thực hiện đường chuyền `time_stamp` (định dạng `phút:giây`, ví dụ `'15:30'`), và cầu thủ nhận bóng `pass_to`.

Một trận đấu kéo dài 90 phút được chia thành hai hiệp:
- **Hiệp 1** (`half_number = 1`): Từ phút `00:00` đến `45:00` (bao gồm cả `45:00`).
- **Hiệp 2** (`half_number = 2`): Từ phút `45:01` đến `90:00`.

Mỗi đường chuyền được tính điểm ưu thế (`dominance`) cho đội bóng của cầu thủ chuyền bóng:
- Nếu cầu thủ nhận bóng thuộc **cùng đội** với cầu thủ chuyền bóng (đường chuyền thành công): tính `+1` điểm.
- Nếu cầu thủ nhận bóng thuộc **đội đối phương** (đường chuyền bị chặn/cắt bóng): tính `-1` điểm.

Viết một giải pháp SQL để tính tổng điểm ưu thế (**dominance**) cho từng đội bóng trong mỗi hiệp đấu.

Trả về bảng kết quả gồm các cột `team_name`, `half_number`, và `dominance` sắp xếp theo `team_name` **tăng dần**, sau đó theo `half_number` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Teams`:

| player_id | team_name |
| :--- | :--- |
| 1 | Arsenal |
| 2 | Arsenal |
| 3 | Chelsea |
| 4 | Chelsea |

Bảng `Passes`:

| pass_from | time_stamp | pass_to |
| :--- | :--- | :--- |
| 1 | 00:15 | 2 |
| 2 | 20:00 | 3 |
| 3 | 35:00 | 4 |
| 4 | 50:00 | 1 |
| 1 | 55:00 | 2 |
| 3 | 75:00 | 4 |

#### Kết quả đầu ra (Output):

| team_name | half_number | dominance |
| :--- | :--- | :--- |
| Arsenal | 1 | 0 |
| Arsenal | 2 | 1 |
| Chelsea | 1 | 1 |
| Chelsea | 2 | 0 |

#### Giải thích:
- Ở Hiệp 1 (thời gian <= 45:00):
  - 00:15: Cầu thủ 1 (Arsenal) chuyền cho 2 (Arsenal) $\rightarrow +1$ điểm cho Arsenal.
  - 20:00: Cầu thủ 2 (Arsenal) chuyền cho 3 (Chelsea) $\rightarrow -1$ điểm cho Arsenal.
  - Tổng ưu thế của Arsenal trong Hiệp 1 = $1 - 1 = 0$.
  - 35:00: Cầu thủ 3 (Chelsea) chuyền cho 4 (Chelsea) $\rightarrow +1$ điểm cho Chelsea.
  - Tổng ưu thế của Chelsea trong Hiệp 1 = $1$.
- Ở Hiệp 2 (thời gian > 45:00):
  - 50:00: Cầu thủ 4 (Chelsea) chuyền cho 1 (Arsenal) $\rightarrow -1$ điểm cho Chelsea.
  - 55:00: Cầu thủ 1 (Arsenal) chuyền cho 2 (Arsenal) $\rightarrow +1$ điểm cho Arsenal.
  - 75:00: Cầu thủ 3 (Chelsea) chuyền cho 4 (Chelsea) $\rightarrow +1$ điểm cho Chelsea.
  - Tổng ưu thế của Arsenal trong Hiệp 2 = $1$.
  - Tổng ưu thế của Chelsea trong Hiệp 2 = $-1 + 1 = 0$.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH PassDetails AS (
    SELECT
        t1.team_name,
        CASE
            WHEN p.time_stamp <= '45:00' THEN 1
            ELSE 2
        END AS half_number,
        CASE
            WHEN t1.team_name = t2.team_name THEN 1
            ELSE -1
        END AS dominance
    FROM Passes p
    JOIN Teams t1 ON p.pass_from = t1.player_id
    JOIN Teams t2 ON p.pass_to = t2.player_id
)
SELECT
    team_name,
    half_number,
    SUM(dominance) AS dominance
FROM PassDetails
GROUP BY team_name, half_number
ORDER BY team_name ASC, half_number ASC;
```

```sql:solution:mssql
WITH PassDetails AS (
    SELECT
        t1.[team_name],
        CASE
            WHEN p.[time_stamp] <= '45:00' THEN 1
            ELSE 2
        END AS half_number,
        CASE
            WHEN t1.[team_name] = t2.[team_name] THEN 1
            ELSE -1
        END AS dominance
    FROM [Passes] p
    JOIN [Teams] t1 ON p.[pass_from] = t1.[player_id]
    JOIN [Teams] t2 ON p.[pass_to] = t2.[player_id]
)
SELECT
    team_name,
    half_number,
    SUM(dominance) AS dominance
FROM PassDetails
GROUP BY team_name, half_number
ORDER BY team_name ASC, half_number ASC;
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
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Chelsea');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Chelsea');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '00:15', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '20:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '35:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '50:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '55:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '75:00', 4);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Arsenal');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Arsenal');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Chelsea');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Chelsea');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '00:15', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '20:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '35:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '50:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '55:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '75:00', 4);
```

```testcase:002-sample:sample:mysql
INSERT INTO Teams (player_id, team_name) VALUES (10, 'Real Madrid');
INSERT INTO Teams (player_id, team_name) VALUES (20, 'Real Madrid');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (10, '10:00', 20);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (10, 'Real Madrid');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (20, 'Real Madrid');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (10, '10:00', 20);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Liverpool');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Liverpool');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '45:00', 2);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Liverpool');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Liverpool');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '45:00', 2);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Liverpool');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Liverpool');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '45:01', 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Liverpool');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Liverpool');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '45:01', 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Team A');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Team B');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '20:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '30:00', 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Team A');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Team B');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '20:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '30:00', 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Barca');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Barca');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '15:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '25:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '35:00', 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Barca');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Barca');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '15:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '25:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '35:00', 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'City');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'City');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '00:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '90:00', 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'City');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'City');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '00:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '90:00', 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (999999, 'United');
INSERT INTO Teams (player_id, team_name) VALUES (888888, 'United');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (999999, '12:30', 888888);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (999999, 'United');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (888888, 'United');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (999999, '12:30', 888888);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Early');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Early');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '05:00', 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Early');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Early');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '05:00', 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Late');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Late');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '60:00', 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Late');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Late');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '60:00', 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'T1');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'T2');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'T3');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '20:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '30:00', 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'T1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'T2');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'T3');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '20:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '30:00', 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Even');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Even');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Opponent');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '20:00', 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Even');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Even');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Opponent');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '20:00', 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Red');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Red');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Blue');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Blue');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '05:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '15:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '25:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '35:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '55:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '65:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '75:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '85:00', 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Red');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Red');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Blue');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Blue');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '05:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '15:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '25:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '35:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '55:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '65:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '75:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '85:00', 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Solo');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Solo');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Squad');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Squad');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Squad');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Squad');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '02:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '03:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '04:00', 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Squad');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Squad');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Squad');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Squad');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '02:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '03:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '04:00', 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Zebra');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Aardvark');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '10:00', 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Zebra');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Aardvark');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '10:00', 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Dom');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Dom');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '01:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '02:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '03:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '04:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '05:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '06:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '07:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '08:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '09:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Dom');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Dom');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '01:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '02:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '03:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '04:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '05:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '06:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '07:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '08:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '09:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Alpha');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Alpha');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '04:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '08:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '12:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '16:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '20:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '24:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '28:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '32:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '36:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '40:00', 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Alpha');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Alpha');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '04:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '08:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '12:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '16:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '20:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '24:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '28:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '32:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '36:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '40:00', 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Loser');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Winner');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '03:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '06:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '09:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '12:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '15:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '18:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '21:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '24:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '27:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '30:00', 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Loser');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Winner');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '03:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '06:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '09:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '12:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '15:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '18:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '21:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '24:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '27:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '30:00', 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Manchester United FC');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Manchester United FC');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '30:00', 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Manchester United FC');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Manchester United FC');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '30:00', 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Boundary');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Boundary');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '45:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '45:01', 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Boundary');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Boundary');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '45:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '45:01', 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Team1');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Team2');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Team3');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Team4');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '10:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '20:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '30:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '40:00', 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Team1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Team2');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Team3');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Team4');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '10:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '20:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '30:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '40:00', 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Side1');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Side0');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Side1');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Side0');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '05:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '10:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '15:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '20:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '25:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '30:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '35:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '40:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '45:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '50:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '55:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '60:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '65:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '70:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '75:00', 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Side1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Side0');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Side1');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Side0');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '05:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '10:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '15:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '20:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '25:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '30:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '35:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '40:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '45:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '50:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '55:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '60:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '65:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '70:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '75:00', 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Teams (player_id, team_name) VALUES (1, 'Inter');
INSERT INTO Teams (player_id, team_name) VALUES (2, 'Inter');
INSERT INTO Teams (player_id, team_name) VALUES (3, 'Milan');
INSERT INTO Teams (player_id, team_name) VALUES (4, 'Milan');
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '04:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '08:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '12:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '16:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '20:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '24:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '28:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '32:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '36:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '40:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '44:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '48:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '52:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '56:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '60:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '64:00', 3);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (2, '68:00', 4);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (3, '72:00', 1);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (4, '76:00', 2);
INSERT INTO Passes (pass_from, time_stamp, pass_to) VALUES (1, '80:00', 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (1, 'Inter');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (2, 'Inter');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (3, 'Milan');
INSERT INTO [Teams] ([player_id], [team_name]) VALUES (4, 'Milan');
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '04:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '08:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '12:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '16:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '20:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '24:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '28:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '32:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '36:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '40:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '44:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '48:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '52:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '56:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '60:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '64:00', 3);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (2, '68:00', 4);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (3, '72:00', 1);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (4, '76:00', 2);
INSERT INTO [Passes] ([pass_from], [time_stamp], [pass_to]) VALUES (1, '80:00', 3);
```
