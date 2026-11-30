---
title: "Tất cả các trận đấu trong giải bóng đá"
slug: "tat-ca-cac-tran-dau-trong-giai-bong-da"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CROSS JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Teams`

| Column Name | Type |
| :--- | :--- |
| team_name | varchar |

`team_name` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa tên của một đội bóng tham dự giải đấu.

Viết một giải pháp SQL để báo cáo tất cả các trận đấu có thể diễn ra trong giải đấu.  
Mỗi đội bóng trong giải phải thi đấu với tất cả các đội bóng khác đúng hai lần: một lần trên sân nhà (`home_team`) và một lần trên sân khách (`away_team`).  
Một đội bóng không thể tự thi đấu với chính mình (tức là `home_team != away_team`).

Trả về bảng kết quả gồm hai cột `home_team` và `away_team` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Teams`:

| team_name |
| :--- |
| Arsenal |
| Real Madrid |
| Chelsea |

#### Kết quả đầu ra (Output):

| home_team | away_team |
| :--- | :--- |
| Real Madrid | Arsenal |
| Chelsea | Arsenal |
| Arsenal | Real Madrid |
| Chelsea | Real Madrid |
| Arsenal | Chelsea |
| Real Madrid | Chelsea |

#### Giải thích:

Tất cả các cặp đấu sân nhà - sân khách giữa 3 đội bóng:
- Arsenal gặp Real Madrid và Chelsea trên sân nhà.
- Real Madrid gặp Arsenal và Chelsea trên sân nhà.
- Chelsea gặp Arsenal và Real Madrid trên sân nhà.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    t1.team_name AS home_team,
    t2.team_name AS away_team
FROM Teams t1
CROSS JOIN Teams t2
WHERE t1.team_name != t2.team_name;
```

```sql:solution:mssql
SELECT
    t1.[team_name] AS home_team,
    t2.[team_name] AS away_team
FROM [Teams] t1
CROSS JOIN [Teams] t2
WHERE t1.[team_name] != t2.[team_name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Teams (
    team_name VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Teams')
CREATE TABLE [Teams] (
    [team_name] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Teams (team_name) VALUES ('Leetcode FC');
INSERT INTO Teams (team_name) VALUES ('Ahly SC');
INSERT INTO Teams (team_name) VALUES ('Real Madrid');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Leetcode FC');
INSERT INTO [Teams] ([team_name]) VALUES ('Ahly SC');
INSERT INTO [Teams] ([team_name]) VALUES ('Real Madrid');
```

```testcase:002-sample:sample:mysql
INSERT INTO Teams (team_name) VALUES ('Leetcode FC');
INSERT INTO Teams (team_name) VALUES ('Leetcode FC');
INSERT INTO Teams (team_name) VALUES ('Ahly SC');
INSERT INTO Teams (team_name) VALUES ('Ahly SC');
INSERT INTO Teams (team_name) VALUES ('Real Madrid');
INSERT INTO Teams (team_name) VALUES ('Real Madrid');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Leetcode FC');
INSERT INTO [Teams] ([team_name]) VALUES ('Leetcode FC');
INSERT INTO [Teams] ([team_name]) VALUES ('Ahly SC');
INSERT INTO [Teams] ([team_name]) VALUES ('Ahly SC');
INSERT INTO [Teams] ([team_name]) VALUES ('Real Madrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Real Madrid');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Leetcode FC');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Leetcode FC');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('TeamA');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('TeamA');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('TeamA'), ('TeamB');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('TeamA'), ('TeamB');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('TeamA'), ('TeamB'), ('TeamC');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('TeamA'), ('TeamB'), ('TeamC');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
INSERT INTO Teams (team_name) VALUES ('Juventus');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
INSERT INTO [Teams] ([team_name]) VALUES ('Juventus');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
INSERT INTO Teams (team_name) VALUES ('Juventus');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
INSERT INTO [Teams] ([team_name]) VALUES ('Juventus');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
INSERT INTO Teams (team_name) VALUES ('Juventus');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
INSERT INTO [Teams] ([team_name]) VALUES ('Juventus');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
INSERT INTO Teams (team_name) VALUES ('ManchesterCity');
INSERT INTO Teams (team_name) VALUES ('RealMadrid');
INSERT INTO Teams (team_name) VALUES ('Barcelona');
INSERT INTO Teams (team_name) VALUES ('Juventus');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
INSERT INTO [Teams] ([team_name]) VALUES ('ManchesterCity');
INSERT INTO [Teams] ([team_name]) VALUES ('RealMadrid');
INSERT INTO [Teams] ([team_name]) VALUES ('Barcelona');
INSERT INTO [Teams] ([team_name]) VALUES ('Juventus');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Teams (team_name) VALUES ('Arsenal');
INSERT INTO Teams (team_name) VALUES ('Chelsea');
INSERT INTO Teams (team_name) VALUES ('Liverpool');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Teams] ([team_name]) VALUES ('Arsenal');
INSERT INTO [Teams] ([team_name]) VALUES ('Chelsea');
INSERT INTO [Teams] ([team_name]) VALUES ('Liverpool');
```

