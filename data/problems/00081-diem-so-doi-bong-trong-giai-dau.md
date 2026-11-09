---
title: "Điểm số đội bóng trong giải đấu"
slug: "diem-so-doi-bong-trong-giai-dau"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "CONDITIONAL LOGIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Teams`

| Column Name | Type |
| :--- | :--- |
| team_id | int |
| team_name | varchar |

`team_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này đại diện cho một đội bóng đá.

Bảng: `Matches`

| Column Name | Type |
| :--- | :--- |
| match_id | int |
| host_team | int |
| guest_team | int |
| host_goals | int |
| guest_goals | int |

`match_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một trận đấu đã kết thúc giữa hai đội bóng khác nhau.  
Các đội `host_team` (đội chủ nhà) và `guest_team` (đội khách) được biểu diễn bằng mã định danh `team_id` tương ứng trong bảng `Teams`, với số bàn thắng ghi được lần lượt là `host_goals` và `guest_goals`.

Bạn cần tính toán tổng điểm số của tất cả các đội bóng sau khi kết thúc mọi trận đấu. Quy tắc tính điểm như sau:
- Một đội nhận được **3 điểm** nếu thắng trận (ghi được nhiều bàn thắng hơn đội đối thủ).
- Một đội nhận được **1 điểm** nếu hòa trận (ghi được số bàn thắng bằng đội đối thủ).
- Một đội nhận được **0 điểm** nếu thua trận (ghi được ít bàn thắng hơn đội đối thủ).

Viết giải pháp SQL để lấy `team_id`, `team_name` và tổng điểm `num_points` của từng đội bóng trong giải đấu sau tất cả các trận đấu đã diễn ra.

Trả về bảng kết quả được sắp xếp theo `num_points` **giảm dần**. Trong trường hợp bằng điểm nhau, sắp xếp theo `team_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Teams`:

| team_id | team_name |
| :--- | :--- |
| 10 | Leetcode FC |
| 20 | NewYork FC |
| 30 | Atlanta FC |
| 40 | Chicago FC |
| 50 | Toronto FC |

Bảng `Matches`:

| match_id | host_team | guest_team | host_goals | guest_goals |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 10 | 20 | 3 | 0 |
| 2 | 30 | 10 | 2 | 2 |
| 3 | 10 | 50 | 5 | 1 |
| 4 | 20 | 30 | 1 | 0 |
| 5 | 50 | 30 | 1 | 0 |

#### Kết quả đầu ra (Output):

| team_id | team_name | num_points |
| :--- | :--- | :--- |
| 10 | Leetcode FC | 7 |
| 20 | NewYork FC | 3 |
| 50 | Toronto FC | 3 |
| 30 | Atlanta FC | 1 |
| 40 | Chicago FC | 0 |

#### Giải thích:

- Đội 10 (Leetcode FC): Thắng trận 1 (3 điểm), hòa trận 2 (1 điểm), thắng trận 3 (3 điểm) -> Tổng 7 điểm.
- Đội 20 (NewYork FC): Thua trận 1 (0 điểm), thắng trận 4 (3 điểm) -> Tổng 3 điểm.
- Đội 50 (Toronto FC): Thua trận 3 (0 điểm), thắng trận 5 (3 điểm) -> Tổng 3 điểm. (Xếp sau đội 20 vì `team_id` 50 > 20).
- Đội 30 (Atlanta FC): Hòa trận 2 (1 điểm), thua trận 4 (0 điểm), thua trận 5 (0 điểm) -> Tổng 1 điểm.
- Đội 40 (Chicago FC): Không thi đấu trận nào -> Tổng 0 điểm.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    t.team_id,
    t.team_name,
    COALESCE(SUM(
        CASE
            WHEN t.team_id = m.host_team AND m.host_goals > m.guest_goals THEN 3
            WHEN t.team_id = m.guest_team AND m.guest_goals > m.host_goals THEN 3
            WHEN m.host_goals = m.guest_goals THEN 1
            ELSE 0
        END
    ), 0) AS num_points
FROM Teams t
LEFT JOIN Matches m ON t.team_id = m.host_team OR t.team_id = m.guest_team
GROUP BY t.team_id, t.team_name
ORDER BY num_points DESC, t.team_id ASC;
```

```sql:solution:mssql
SELECT
    t.[team_id],
    t.[team_name],
    COALESCE(SUM(
        CASE
            WHEN t.[team_id] = m.[host_team] AND m.[host_goals] > m.[guest_goals] THEN 3
            WHEN t.[team_id] = m.[guest_team] AND m.[guest_goals] > m.[host_goals] THEN 3
            WHEN m.[host_goals] = m.[guest_goals] THEN 1
            ELSE 0
        END
    ), 0) AS num_points
FROM [Teams] t
LEFT JOIN [Matches] m ON t.[team_id] = m.[host_team] OR t.[team_id] = m.[guest_team]
GROUP BY t.[team_id], t.[team_name]
ORDER BY num_points DESC, t.[team_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Teams (
    team_id INT,
    team_name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Matches (
    match_id INT,
    host_team INT,
    guest_team INT,
    host_goals INT,
    guest_goals INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Teams')
CREATE TABLE [Teams] (
    [team_id] INT,
    [team_name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Matches')
CREATE TABLE [Matches] (
    [match_id] INT,
    [host_team] INT,
    [guest_team] INT,
    [host_goals] INT,
    [guest_goals] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('10', 'Leetcode FC');

INSERT INTO Teams (team_id, team_name) VALUES ('20', 'NewYork FC');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Atlanta FC');

INSERT INTO Teams (team_id, team_name) VALUES ('40', 'Chicago FC');

INSERT INTO Teams (team_id, team_name) VALUES ('50', 'Toronto FC');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '10', '20', '3', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '30', '10', '2', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '10', '50', '5', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '20', '30', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '50', '30', '1', '0');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Leetcode FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (20, 'NewYork FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Atlanta FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (40, 'Chicago FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (50, 'Toronto FC');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 10, 20, 3, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 30, 10, 2, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 10, 50, 5, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 20, 30, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 50, 30, 1, 0);
```

```testcase:002-sample:sample:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('10', 'Leetcode FC');

INSERT INTO Teams (team_id, team_name) VALUES ('10', 'Leetcode FC');

INSERT INTO Teams (team_id, team_name) VALUES ('20', 'NewYork FC');

INSERT INTO Teams (team_id, team_name) VALUES ('20', 'NewYork FC');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Atlanta FC');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Atlanta FC');

INSERT INTO Teams (team_id, team_name) VALUES ('40', 'Chicago FC');

INSERT INTO Teams (team_id, team_name) VALUES ('40', 'Chicago FC');

INSERT INTO Teams (team_id, team_name) VALUES ('50', 'Toronto FC');

INSERT INTO Teams (team_id, team_name) VALUES ('50', 'Toronto FC');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '10', '20', '3', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '10', '20', '3', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '30', '10', '2', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '30', '10', '2', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '10', '50', '5', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '10', '50', '5', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '20', '30', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '20', '30', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '50', '30', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '50', '30', '1', '0');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Leetcode FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Leetcode FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (20, 'NewYork FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (20, 'NewYork FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Atlanta FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Atlanta FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (40, 'Chicago FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (40, 'Chicago FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (50, 'Toronto FC');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (50, 'Toronto FC');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 10, 20, 3, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 10, 20, 3, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 30, 10, 2, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 30, 10, 2, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 10, 50, 5, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 10, 50, 5, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 20, 30, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 20, 30, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 50, 30, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 50, 30, 1, 0);
```

```testcase:003-sample:sample:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('10', 'Leetcode FC');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Leetcode FC');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('1', 'Arsenal');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Arsenal');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('1', 'Arsenal');

INSERT INTO Teams (team_id, team_name) VALUES ('2', 'Chelsea');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '1', '2', '2', '2');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Arsenal');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Chelsea');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 1, 2, 2, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('1', 'Arsenal');

INSERT INTO Teams (team_id, team_name) VALUES ('2', 'Chelsea');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '1', '2', '0', '3');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Arsenal');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Chelsea');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 1, 2, 0, 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('30', 'C');

INSERT INTO Teams (team_id, team_name) VALUES ('10', 'A');

INSERT INTO Teams (team_id, team_name) VALUES ('20', 'B');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '10', '20', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '20', '30', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '30', '10', '1', '0');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'C');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'A');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (20, 'B');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 10, 20, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 20, 30, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 30, 10, 1, 0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('1', 'Alpha');

INSERT INTO Teams (team_id, team_name) VALUES ('2', 'Beta');

INSERT INTO Teams (team_id, team_name) VALUES ('3', 'Gamma');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '1', '2', '0', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '2', '3', '0', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '1', '3', '0', '0');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Alpha');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Beta');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Gamma');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 1, 2, 0, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 2, 3, 0, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 1, 3, 0, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('2', 'Team_2');

INSERT INTO Teams (team_id, team_name) VALUES ('11', 'Team_11');

INSERT INTO Teams (team_id, team_name) VALUES ('22', 'Team_22');

INSERT INTO Teams (team_id, team_name) VALUES ('25', 'Team_25');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Team_30');

INSERT INTO Teams (team_id, team_name) VALUES ('31', 'Team_31');

INSERT INTO Teams (team_id, team_name) VALUES ('35', 'Team_35');

INSERT INTO Teams (team_id, team_name) VALUES ('36', 'Team_36');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '36', '31', '4', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '31', '22', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '25', '22', '5', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '11', '36', '4', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '22', '35', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '22', '25', '1', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '36', '11', '5', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '2', '30', '5', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '35', '22', '2', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '30', '36', '2', '5');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Team_2');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (11, 'Team_11');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (22, 'Team_22');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (25, 'Team_25');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Team_30');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (31, 'Team_31');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (35, 'Team_35');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (36, 'Team_36');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 36, 31, 4, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 31, 22, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 25, 22, 5, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 11, 36, 4, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 22, 35, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 22, 25, 1, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 36, 11, 5, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 2, 30, 5, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 35, 22, 2, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 30, 36, 2, 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('4', 'Team_4');

INSERT INTO Teams (team_id, team_name) VALUES ('11', 'Team_11');

INSERT INTO Teams (team_id, team_name) VALUES ('28', 'Team_28');

INSERT INTO Teams (team_id, team_name) VALUES ('43', 'Team_43');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '28', '4', '1', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '4', '43', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '11', '28', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '43', '4', '0', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '11', '4', '0', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '43', '4', '0', '4');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Team_4');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (11, 'Team_11');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (28, 'Team_28');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (43, 'Team_43');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 28, 4, 1, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 4, 43, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 11, 28, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 43, 4, 0, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 11, 4, 0, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 43, 4, 0, 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('1', 'Team_1');

INSERT INTO Teams (team_id, team_name) VALUES ('15', 'Team_15');

INSERT INTO Teams (team_id, team_name) VALUES ('24', 'Team_24');

INSERT INTO Teams (team_id, team_name) VALUES ('27', 'Team_27');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Team_30');

INSERT INTO Teams (team_id, team_name) VALUES ('45', 'Team_45');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '1', '27', '5', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '27', '15', '0', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '30', '27', '5', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '24', '45', '4', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '1', '27', '4', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '30', '24', '1', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '27', '24', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '30', '45', '1', '4');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Team_1');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (15, 'Team_15');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (24, 'Team_24');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (27, 'Team_27');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Team_30');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (45, 'Team_45');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 1, 27, 5, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 27, 15, 0, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 30, 27, 5, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 24, 45, 4, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 1, 27, 4, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 30, 24, 1, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 27, 24, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 30, 45, 1, 4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('3', 'Team_3');

INSERT INTO Teams (team_id, team_name) VALUES ('4', 'Team_4');

INSERT INTO Teams (team_id, team_name) VALUES ('5', 'Team_5');

INSERT INTO Teams (team_id, team_name) VALUES ('11', 'Team_11');

INSERT INTO Teams (team_id, team_name) VALUES ('16', 'Team_16');

INSERT INTO Teams (team_id, team_name) VALUES ('17', 'Team_17');

INSERT INTO Teams (team_id, team_name) VALUES ('20', 'Team_20');

INSERT INTO Teams (team_id, team_name) VALUES ('34', 'Team_34');

INSERT INTO Teams (team_id, team_name) VALUES ('49', 'Team_49');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '11', '5', '5', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '5', '4', '1', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '20', '16', '2', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '11', '49', '1', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '17', '4', '2', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '16', '34', '0', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '4', '49', '5', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '17', '11', '2', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '34', '5', '4', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '3', '20', '1', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('11', '34', '4', '2', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('12', '5', '34', '5', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('13', '11', '49', '1', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('14', '34', '20', '3', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('15', '5', '4', '5', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('16', '34', '16', '2', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('17', '49', '17', '1', '2');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (3, 'Team_3');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Team_4');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (5, 'Team_5');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (11, 'Team_11');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (16, 'Team_16');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (17, 'Team_17');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (20, 'Team_20');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (34, 'Team_34');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (49, 'Team_49');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 11, 5, 5, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 5, 4, 1, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 20, 16, 2, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 11, 49, 1, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 17, 4, 2, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 16, 34, 0, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 4, 49, 5, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 17, 11, 2, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 34, 5, 4, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 3, 20, 1, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (11, 34, 4, 2, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (12, 5, 34, 5, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (13, 11, 49, 1, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (14, 34, 20, 3, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (15, 5, 4, 5, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (16, 34, 16, 2, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (17, 49, 17, 1, 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('1', 'Team_1');

INSERT INTO Teams (team_id, team_name) VALUES ('5', 'Team_5');

INSERT INTO Teams (team_id, team_name) VALUES ('10', 'Team_10');

INSERT INTO Teams (team_id, team_name) VALUES ('12', 'Team_12');

INSERT INTO Teams (team_id, team_name) VALUES ('15', 'Team_15');

INSERT INTO Teams (team_id, team_name) VALUES ('17', 'Team_17');

INSERT INTO Teams (team_id, team_name) VALUES ('21', 'Team_21');

INSERT INTO Teams (team_id, team_name) VALUES ('24', 'Team_24');

INSERT INTO Teams (team_id, team_name) VALUES ('41', 'Team_41');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '24', '12', '4', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '41', '5', '5', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '15', '17', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '17', '41', '3', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '1', '15', '2', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '24', '10', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '1', '5', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '17', '15', '0', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '5', '41', '2', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '5', '10', '2', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('11', '10', '15', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('12', '41', '12', '3', '0');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Team_1');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (5, 'Team_5');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Team_10');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (12, 'Team_12');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (15, 'Team_15');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (17, 'Team_17');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (21, 'Team_21');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (24, 'Team_24');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (41, 'Team_41');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 24, 12, 4, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 41, 5, 5, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 15, 17, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 17, 41, 3, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 1, 15, 2, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 24, 10, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 1, 5, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 17, 15, 0, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 5, 41, 2, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 5, 10, 2, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (11, 10, 15, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (12, 41, 12, 3, 0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('1', 'Team_1');

INSERT INTO Teams (team_id, team_name) VALUES ('2', 'Team_2');

INSERT INTO Teams (team_id, team_name) VALUES ('4', 'Team_4');

INSERT INTO Teams (team_id, team_name) VALUES ('10', 'Team_10');

INSERT INTO Teams (team_id, team_name) VALUES ('25', 'Team_25');

INSERT INTO Teams (team_id, team_name) VALUES ('48', 'Team_48');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '25', '4', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '25', '10', '0', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '25', '2', '3', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '4', '25', '5', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '10', '48', '5', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '4', '1', '2', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '10', '25', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '2', '25', '1', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '1', '2', '0', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '25', '4', '2', '0');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (1, 'Team_1');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Team_2');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Team_4');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Team_10');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (25, 'Team_25');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (48, 'Team_48');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 25, 4, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 25, 10, 0, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 25, 2, 3, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 4, 25, 5, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 10, 48, 5, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 4, 1, 2, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 10, 25, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 2, 25, 1, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 1, 2, 0, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 25, 4, 2, 0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('4', 'Team_4');

INSERT INTO Teams (team_id, team_name) VALUES ('8', 'Team_8');

INSERT INTO Teams (team_id, team_name) VALUES ('10', 'Team_10');

INSERT INTO Teams (team_id, team_name) VALUES ('20', 'Team_20');

INSERT INTO Teams (team_id, team_name) VALUES ('29', 'Team_29');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Team_30');

INSERT INTO Teams (team_id, team_name) VALUES ('43', 'Team_43');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '8', '30', '4', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '4', '20', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '29', '30', '0', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '30', '20', '2', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '29', '10', '0', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '43', '20', '3', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '4', '8', '4', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '43', '10', '2', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '8', '10', '0', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '20', '4', '5', '5');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Team_4');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (8, 'Team_8');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (10, 'Team_10');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (20, 'Team_20');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (29, 'Team_29');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Team_30');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (43, 'Team_43');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 8, 30, 4, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 4, 20, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 29, 30, 0, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 30, 20, 2, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 29, 10, 0, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 43, 20, 3, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 4, 8, 4, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 43, 10, 2, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 8, 10, 0, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 20, 4, 5, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('2', 'Team_2');

INSERT INTO Teams (team_id, team_name) VALUES ('13', 'Team_13');

INSERT INTO Teams (team_id, team_name) VALUES ('24', 'Team_24');

INSERT INTO Teams (team_id, team_name) VALUES ('26', 'Team_26');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Team_30');

INSERT INTO Teams (team_id, team_name) VALUES ('35', 'Team_35');

INSERT INTO Teams (team_id, team_name) VALUES ('36', 'Team_36');

INSERT INTO Teams (team_id, team_name) VALUES ('45', 'Team_45');

INSERT INTO Teams (team_id, team_name) VALUES ('46', 'Team_46');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '45', '2', '2', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '30', '24', '0', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '36', '13', '4', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '26', '2', '2', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '26', '35', '0', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '24', '26', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '2', '24', '5', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '2', '26', '4', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '30', '46', '5', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '45', '13', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('11', '2', '26', '5', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('12', '2', '45', '1', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('13', '13', '35', '4', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('14', '13', '26', '3', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('15', '46', '26', '1', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('16', '30', '24', '3', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('17', '13', '35', '0', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('18', '45', '2', '3', '0');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Team_2');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (13, 'Team_13');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (24, 'Team_24');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (26, 'Team_26');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Team_30');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (35, 'Team_35');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (36, 'Team_36');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (45, 'Team_45');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (46, 'Team_46');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 45, 2, 2, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 30, 24, 0, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 36, 13, 4, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 26, 2, 2, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 26, 35, 0, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 24, 26, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 2, 24, 5, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 2, 26, 4, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 30, 46, 5, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 45, 13, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (11, 2, 26, 5, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (12, 2, 45, 1, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (13, 13, 35, 4, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (14, 13, 26, 3, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (15, 46, 26, 1, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (16, 30, 24, 3, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (17, 13, 35, 0, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (18, 45, 2, 3, 0);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('17', 'Team_17');

INSERT INTO Teams (team_id, team_name) VALUES ('18', 'Team_18');

INSERT INTO Teams (team_id, team_name) VALUES ('19', 'Team_19');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Team_30');

INSERT INTO Teams (team_id, team_name) VALUES ('37', 'Team_37');

INSERT INTO Teams (team_id, team_name) VALUES ('41', 'Team_41');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '30', '18', '2', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '37', '18', '4', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '41', '19', '0', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '30', '41', '0', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '37', '30', '2', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '17', '19', '3', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '37', '19', '4', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '19', '41', '0', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '41', '18', '5', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '37', '41', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('11', '41', '17', '4', '3');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (17, 'Team_17');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (18, 'Team_18');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (19, 'Team_19');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Team_30');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (37, 'Team_37');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (41, 'Team_41');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 30, 18, 2, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 37, 18, 4, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 41, 19, 0, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 30, 41, 0, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 37, 30, 2, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 17, 19, 3, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 37, 19, 4, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 19, 41, 0, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 41, 18, 5, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 37, 41, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (11, 41, 17, 4, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('4', 'Team_4');

INSERT INTO Teams (team_id, team_name) VALUES ('24', 'Team_24');

INSERT INTO Teams (team_id, team_name) VALUES ('27', 'Team_27');

INSERT INTO Teams (team_id, team_name) VALUES ('28', 'Team_28');

INSERT INTO Teams (team_id, team_name) VALUES ('30', 'Team_30');

INSERT INTO Teams (team_id, team_name) VALUES ('33', 'Team_33');

INSERT INTO Teams (team_id, team_name) VALUES ('40', 'Team_40');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '4', '28', '4', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '28', '30', '4', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '27', '40', '2', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '27', '4', '4', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '24', '4', '4', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '4', '28', '1', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '4', '24', '1', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '4', '30', '1', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '40', '28', '2', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '40', '4', '4', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('11', '40', '28', '1', '0');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (4, 'Team_4');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (24, 'Team_24');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (27, 'Team_27');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (28, 'Team_28');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (30, 'Team_30');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (33, 'Team_33');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (40, 'Team_40');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 4, 28, 4, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 28, 30, 4, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 27, 40, 2, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 27, 4, 4, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 24, 4, 4, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 4, 28, 1, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 4, 24, 1, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 4, 30, 1, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 40, 28, 2, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 40, 4, 4, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (11, 40, 28, 1, 0);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('2', 'Team_2');

INSERT INTO Teams (team_id, team_name) VALUES ('21', 'Team_21');

INSERT INTO Teams (team_id, team_name) VALUES ('23', 'Team_23');

INSERT INTO Teams (team_id, team_name) VALUES ('26', 'Team_26');

INSERT INTO Teams (team_id, team_name) VALUES ('34', 'Team_34');

INSERT INTO Teams (team_id, team_name) VALUES ('35', 'Team_35');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '34', '23', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '26', '34', '5', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '34', '23', '1', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '21', '2', '4', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '23', '2', '1', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '21', '35', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '23', '21', '2', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '21', '34', '2', '2');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '34', '2', '0', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '2', '35', '5', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('11', '35', '21', '3', '5');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (2, 'Team_2');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (21, 'Team_21');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (23, 'Team_23');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (26, 'Team_26');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (34, 'Team_34');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (35, 'Team_35');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 34, 23, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 26, 34, 5, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 34, 23, 1, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 21, 2, 4, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 23, 2, 1, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 21, 35, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 23, 21, 2, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 21, 34, 2, 2);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 34, 2, 0, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 2, 35, 5, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (11, 35, 21, 3, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('27', 'Team_27');

INSERT INTO Teams (team_id, team_name) VALUES ('31', 'Team_31');

INSERT INTO Teams (team_id, team_name) VALUES ('35', 'Team_35');

INSERT INTO Teams (team_id, team_name) VALUES ('36', 'Team_36');

INSERT INTO Teams (team_id, team_name) VALUES ('37', 'Team_37');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '37', '31', '5', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '27', '31', '2', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '35', '27', '2', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '35', '31', '2', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '35', '27', '4', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '37', '31', '3', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '35', '36', '3', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '36', '27', '3', '3');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (27, 'Team_27');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (31, 'Team_31');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (35, 'Team_35');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (36, 'Team_36');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (37, 'Team_37');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 37, 31, 5, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 27, 31, 2, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 35, 27, 2, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 35, 31, 2, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 35, 27, 4, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 37, 31, 3, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 35, 36, 3, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 36, 27, 3, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('11', 'Team_11');

INSERT INTO Teams (team_id, team_name) VALUES ('23', 'Team_23');

INSERT INTO Teams (team_id, team_name) VALUES ('27', 'Team_27');

INSERT INTO Teams (team_id, team_name) VALUES ('44', 'Team_44');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '44', '23', '1', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '11', '44', '5', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '44', '27', '2', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '23', '44', '3', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '27', '44', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '23', '11', '4', '4');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (11, 'Team_11');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (23, 'Team_23');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (27, 'Team_27');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (44, 'Team_44');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 44, 23, 1, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 11, 44, 5, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 44, 27, 2, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 23, 44, 3, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 27, 44, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 23, 11, 4, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('11', 'Team_11');

INSERT INTO Teams (team_id, team_name) VALUES ('14', 'Team_14');

INSERT INTO Teams (team_id, team_name) VALUES ('19', 'Team_19');

INSERT INTO Teams (team_id, team_name) VALUES ('32', 'Team_32');

INSERT INTO Teams (team_id, team_name) VALUES ('46', 'Team_46');

INSERT INTO Teams (team_id, team_name) VALUES ('48', 'Team_48');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '46', '11', '4', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '32', '19', '4', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '32', '48', '4', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '19', '11', '1', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '32', '11', '3', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '32', '14', '5', '0');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (11, 'Team_11');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (14, 'Team_14');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (19, 'Team_19');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (32, 'Team_32');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (46, 'Team_46');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (48, 'Team_48');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 46, 11, 4, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 32, 19, 4, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 32, 48, 4, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 19, 11, 1, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 32, 11, 3, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 32, 14, 5, 0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('16', 'Team_16');

INSERT INTO Teams (team_id, team_name) VALUES ('19', 'Team_19');

INSERT INTO Teams (team_id, team_name) VALUES ('24', 'Team_24');

INSERT INTO Teams (team_id, team_name) VALUES ('28', 'Team_28');

INSERT INTO Teams (team_id, team_name) VALUES ('46', 'Team_46');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '19', '24', '2', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '24', '28', '1', '1');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '16', '46', '2', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '16', '19', '2', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '24', '46', '1', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('6', '28', '16', '3', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('7', '24', '28', '1', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('8', '28', '46', '5', '5');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('9', '19', '16', '2', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('10', '16', '28', '2', '0');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (16, 'Team_16');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (19, 'Team_19');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (24, 'Team_24');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (28, 'Team_28');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (46, 'Team_46');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 19, 24, 2, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 24, 28, 1, 1);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 16, 46, 2, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 16, 19, 2, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 24, 46, 1, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (6, 28, 16, 3, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (7, 24, 28, 1, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (8, 28, 46, 5, 5);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (9, 19, 16, 2, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (10, 16, 28, 2, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Teams (team_id, team_name) VALUES ('11', 'Team_11');

INSERT INTO Teams (team_id, team_name) VALUES ('39', 'Team_39');

INSERT INTO Teams (team_id, team_name) VALUES ('43', 'Team_43');

INSERT INTO Teams (team_id, team_name) VALUES ('44', 'Team_44');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('1', '44', '43', '5', '3');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('2', '44', '11', '2', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('3', '11', '44', '3', '4');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('4', '11', '44', '2', '0');

INSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES ('5', '43', '11', '3', '2');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Teams] ([team_id], [team_name]) VALUES (11, 'Team_11');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (39, 'Team_39');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (43, 'Team_43');

INSERT INTO [Teams] ([team_id], [team_name]) VALUES (44, 'Team_44');

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (1, 44, 43, 5, 3);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (2, 44, 11, 2, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (3, 11, 44, 3, 4);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (4, 11, 44, 2, 0);

INSERT INTO [Matches] ([match_id], [host_team], [guest_team], [host_goals], [guest_goals]) VALUES (5, 43, 11, 3, 2);
```
