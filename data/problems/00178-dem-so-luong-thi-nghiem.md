---
title: "Đếm số lượng thí nghiệm"
slug: "dem-so-luong-thi-nghiem"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CROSS JOIN", "JOIN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Experiments`

| Column Name | Type |
| :--- | :--- |
| experiment_id | int |
| platform | ENUM('Android', 'IOS', 'Web') |
| experiment_name | ENUM('Reading', 'Sports', 'Programming') |

`experiment_id` là cột có giá trị duy nhất (unique) của bảng này.  
`platform` là kiểu ENUM gồm các giá trị: `'Android'`, `'IOS'`, `'Web'`.  
`experiment_name` là kiểu ENUM gồm các giá trị: `'Reading'`, `'Sports'`, `'Programming'`.  
Mỗi dòng lưu thông tin về mã thí nghiệm `experiment_id`, nền tảng chạy thí nghiệm `platform`, và tên thí nghiệm `experiment_name`.

Viết giải pháp SQL để đếm số lượng thí nghiệm đã thực hiện cho mỗi cặp kết hợp giữa nền tảng (`platform`) và tên thí nghiệm (`experiment_name`).

Bảng kết quả phải chứa **đầy đủ tất cả 9 cặp kết hợp** có thể có giữa nền tảng và tên thí nghiệm. Nếu một cặp kết hợp không có thí nghiệm nào được thực hiện, hãy trả về số lượng là `0`.

Trả về bảng kết quả gồm: `platform`, `experiment_name`, `num_experiments` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Experiments`:

| experiment_id | platform | experiment_name |
| :--- | :--- | :--- |
| 4 | IOS | Programming |
| 13 | IOS | Sports |
| 14 | Android | Reading |
| 8 | Web | Reading |
| 12 | Web | Reading |
| 18 | Web | Programming |

#### Kết quả đầu ra (Output):

| platform | experiment_name | num_experiments |
| :--- | :--- | :--- |
| Android | Reading | 1 |
| Android | Sports | 0 |
| Android | Programming | 0 |
| IOS | Reading | 0 |
| IOS | Sports | 1 |
| IOS | Programming | 1 |
| Web | Reading | 2 |
| Web | Sports | 0 |
| Web | Programming | 1 |

#### Giải thích:

- Trên nền tảng Android: Có 1 thí nghiệm Reading, 0 Sports, 0 Programming.
- Trên nền tảng IOS: Có 0 thí nghiệm Reading, 1 Sports (id 13), 1 Programming (id 4).
- Trên nền tảng Web: Có 2 thí nghiệm Reading (id 8 và 12), 0 Sports, 1 Programming (id 18).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Platforms AS (
    SELECT 'Android' AS platform
    UNION SELECT 'IOS'
    UNION SELECT 'Web'
),
ExperimentsList AS (
    SELECT 'Reading' AS experiment_name
    UNION SELECT 'Sports'
    UNION SELECT 'Programming'
),
AllPairs AS (
    SELECT p.platform, e.experiment_name
    FROM Platforms p
    CROSS JOIN ExperimentsList e
)
SELECT
    a.platform,
    a.experiment_name,
    COUNT(exp.experiment_id) AS num_experiments
FROM AllPairs a
LEFT JOIN Experiments exp
    ON a.platform = exp.platform
    AND a.experiment_name = exp.experiment_name
GROUP BY a.platform, a.experiment_name;
```

```sql:solution:mssql
WITH Platforms AS (
    SELECT 'Android' AS platform
    UNION SELECT 'IOS'
    UNION SELECT 'Web'
),
ExperimentsList AS (
    SELECT 'Reading' AS experiment_name
    UNION SELECT 'Sports'
    UNION SELECT 'Programming'
),
AllPairs AS (
    SELECT p.platform, e.experiment_name
    FROM Platforms p
    CROSS JOIN ExperimentsList e
)
SELECT
    a.platform,
    a.experiment_name,
    COUNT(exp.[experiment_id]) AS num_experiments
FROM AllPairs a
LEFT JOIN [Experiments] exp
    ON a.platform = exp.[platform]
    AND a.experiment_name = exp.[experiment_name]
GROUP BY a.platform, a.experiment_name;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Experiments (
    experiment_id INT,
    platform ENUM('Android', 'IOS', 'Web'),
    experiment_name ENUM('Reading', 'Sports', 'Programming')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Experiments')
CREATE TABLE [Experiments] (
    [experiment_id] INT,
    [platform] VARCHAR(20),
    [experiment_name] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('13', 'IOS', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('14', 'Android', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('8', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('12', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('18', 'Web', 'Programming');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('13', 'IOS', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('14', 'Android', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('8', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('12', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('18', 'Web', 'Programming');
```

```testcase:002-sample:sample:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Sports');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Sports');
```

```testcase:003-sample:sample:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Programming');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Programming');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'Android', 'Programming');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'Android', 'Programming');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('8', 'Android', 'Sports');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('8', 'Android', 'Sports');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'IOS', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('8', 'Android', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('9', 'Android', 'Programming');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'IOS', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('8', 'Android', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('9', 'Android', 'Programming');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Programming');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Programming');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Web', 'Reading');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Web', 'Reading');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Reading');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Reading');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'Web', 'Programming');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'Web', 'Programming');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'IOS', 'Programming');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'IOS', 'Programming');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'IOS', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'IOS', 'Programming');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'IOS', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'IOS', 'Programming');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('8', 'Android', 'Sports');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('8', 'Android', 'Sports');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Android', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('8', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('9', 'Android', 'Reading');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Android', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('8', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('9', 'Android', 'Reading');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Android', 'Programming');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Android', 'Programming');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'IOS', 'Reading');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'IOS', 'Reading');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Android', 'Sports');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Android', 'Sports');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'Web', 'Programming');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'Web', 'Programming');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Android', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Android', 'Programming');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Android', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Android', 'Programming');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Android', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'IOS', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'Web', 'Sports');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Android', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'IOS', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'Web', 'Sports');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'Android', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Android', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('8', 'Web', 'Programming');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'Android', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Android', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('8', 'Web', 'Programming');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'IOS', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'Android', 'Reading');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('4', 'Web', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('5', 'IOS', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('6', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('7', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('8', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('9', 'IOS', 'Programming');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'IOS', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'Android', 'Reading');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('4', 'Web', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('5', 'IOS', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('6', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('7', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('8', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('9', 'IOS', 'Programming');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Sports');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Sports');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('1', 'Android', 'Sports');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('2', 'Web', 'Programming');
INSERT INTO Experiments (experiment_id, platform, experiment_name) VALUES ('3', 'IOS', 'Reading');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('1', 'Android', 'Sports');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('2', 'Web', 'Programming');
INSERT INTO [Experiments] ([experiment_id], [platform], [experiment_name]) VALUES ('3', 'IOS', 'Reading');
```
