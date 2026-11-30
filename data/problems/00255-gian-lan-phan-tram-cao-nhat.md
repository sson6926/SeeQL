---
title: "Gian lận phần trăm cao nhất"
slug: "gian-lan-phan-tram-cao-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Fraud`

| Column Name | Type |
| :--- | :--- |
| policy_id | int |
| state | varchar |
| fraud_score | decimal |

`policy_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã hợp đồng bảo hiểm `policy_id`, bang `state` và điểm số dự đoán gian lận `fraud_score` (từ 0.00 đến 1.00).

Công ty bảo hiểm đã phát triển mô hình dự đoán xác suất gian lận cho các yêu cầu bồi thường và cần phân bổ chuyên viên xử lý cho **top 5% các yêu cầu bồi thường có nguy cơ gian lận cao nhất** tại **mỗi bang**.

Viết một giải pháp SQL để tìm các hợp đồng bảo hiểm thuộc **top 5 percentile** về `fraud_score` trong từng bang (tính bằng hàm `PERCENT_RANK()` phân vùng theo `state`, sắp xếp giảm dần theo `fraud_score`, với giá trị phân vị `<= 0.05`).

Trả về bảng kết quả gồm các cột `policy_id`, `state`, `fraud_score` được sắp xếp theo `state` **tăng dần**, `fraud_score` **giảm dần**, và `policy_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Fraud`:

| policy_id | state | fraud_score |
| :--- | :--- | :--- |
| 1 | California | 0.92 |
| 2 | California | 0.68 |
| 3 | California | 0.17 |
| 4 | New York | 0.94 |
| 5 | New York | 0.81 |
| 6 | New York | 0.77 |
| 7 | Texas | 0.98 |
| 8 | Texas | 0.97 |
| 9 | Texas | 0.96 |
| 10 | Florida | 0.97 |
| 11 | Florida | 0.98 |
| 12 | Florida | 0.78 |
| 13 | Florida | 0.88 |
| 14 | Florida | 0.66 |

#### Kết quả đầu ra (Output):

| policy_id | state | fraud_score |
| :--- | :--- | :--- |
| 1 | California | 0.92 |
| 11 | Florida | 0.98 |
| 4 | New York | 0.94 |
| 7 | Texas | 0.98 |

#### Giải thích:

- Tại California (3 dòng): Hợp đồng 1 có điểm cao nhất (0.92) đạt percent rank 0 <= 0.05.
- Tại Florida (5 dòng): Hợp đồng 11 có điểm cao nhất (0.98) đạt percent rank 0 <= 0.05.
- Tại New York (3 dòng): Hợp đồng 4 có điểm cao nhất (0.94) đạt percent rank 0 <= 0.05.
- Tại Texas (3 dòng): Hợp đồng 7 có điểm cao nhất (0.98) đạt percent rank 0 <= 0.05.
Bảng kết quả được sắp xếp theo `state` tăng dần, `fraud_score` giảm dần, và `policy_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedFraud AS (
    SELECT
        policy_id,
        state,
        fraud_score,
        PERCENT_RANK() OVER (
            PARTITION BY state
            ORDER BY fraud_score DESC
        ) AS pr
    FROM Fraud
)
SELECT
    policy_id,
    state,
    fraud_score
FROM RankedFraud
WHERE pr <= 0.05
ORDER BY state ASC, fraud_score DESC, policy_id ASC;
```

```sql:solution:mssql
WITH RankedFraud AS (
    SELECT
        [policy_id],
        [state],
        [fraud_score],
        PERCENT_RANK() OVER (
            PARTITION BY [state]
            ORDER BY [fraud_score] DESC
        ) AS pr
    FROM [Fraud]
)
SELECT
    [policy_id],
    [state],
    [fraud_score]
FROM RankedFraud
WHERE pr <= 0.05
ORDER BY [state] ASC, [fraud_score] DESC, [policy_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Fraud (
    policy_id INT,
    state VARCHAR(50),
    fraud_score DECIMAL(5, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Fraud')
CREATE TABLE [Fraud] (
    [policy_id] INT,
    [state] VARCHAR(50),
    [fraud_score] DECIMAL(5, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'California', 0.92);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'California', 0.68);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'California', 0.17);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'New York', 0.94);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'New York', 0.81);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (6, 'New York', 0.77);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (7, 'Texas', 0.98);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (8, 'Texas', 0.97);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (9, 'Texas', 0.96);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (10, 'Florida', 0.97);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (11, 'Florida', 0.98);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (12, 'Florida', 0.78);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (13, 'Florida', 0.88);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (14, 'Florida', 0.66);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'California', 0.92);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'California', 0.68);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'California', 0.17);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'New York', 0.94);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'New York', 0.81);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (6, 'New York', 0.77);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (7, 'Texas', 0.98);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (8, 'Texas', 0.97);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (9, 'Texas', 0.96);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (10, 'Florida', 0.97);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (11, 'Florida', 0.98);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (12, 'Florida', 0.78);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (13, 'Florida', 0.88);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (14, 'Florida', 0.66);
```

```testcase:002-sample:sample:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'Ohio', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'Ohio', 0.40);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'Ohio', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'Ohio', 0.40);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'Nevada', 0.99);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'Nevada', 0.99);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'Utah', 0.90);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'Utah', 0.90);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'Utah', 0.90);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'Utah', 0.90);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State6', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State6', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State6', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State6', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State6', 0.55);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State6', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State6', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State6', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State6', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State6', 0.55);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State7', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State7', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State7', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State7', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State7', 0.55);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State7', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State7', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State7', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State7', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State7', 0.55);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State8', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State8', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State8', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State8', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State8', 0.55);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State8', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State8', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State8', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State8', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State8', 0.55);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State9', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State9', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State9', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State9', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State9', 0.55);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State9', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State9', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State9', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State9', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State9', 0.55);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State10', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State10', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State10', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State10', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State10', 0.55);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State10', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State10', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State10', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State10', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State10', 0.55);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State11', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State11', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State11', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State11', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State11', 0.55);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State11', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State11', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State11', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State11', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State11', 0.55);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State12', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State12', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State12', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State12', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State12', 0.55);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State12', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State12', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State12', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State12', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State12', 0.55);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State13', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State13', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State13', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State13', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State13', 0.55);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State13', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State13', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State13', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State13', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State13', 0.55);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State14', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State14', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State14', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State14', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State14', 0.55);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State14', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State14', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State14', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State14', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State14', 0.55);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State15', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State15', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State15', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State15', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State15', 0.55);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State15', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State15', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State15', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State15', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State15', 0.55);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State16', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State16', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State16', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State16', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State16', 0.55);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State16', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State16', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State16', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State16', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State16', 0.55);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State17', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State17', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State17', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State17', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State17', 0.55);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State17', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State17', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State17', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State17', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State17', 0.55);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State18', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State18', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State18', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State18', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State18', 0.55);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State18', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State18', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State18', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State18', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State18', 0.55);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State19', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State19', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State19', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State19', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State19', 0.55);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State19', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State19', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State19', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State19', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State19', 0.55);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State20', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State20', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State20', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State20', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State20', 0.55);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State20', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State20', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State20', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State20', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State20', 0.55);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State21', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State21', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State21', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State21', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State21', 0.55);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State21', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State21', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State21', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State21', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State21', 0.55);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State22', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State22', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State22', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State22', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State22', 0.55);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State22', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State22', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State22', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State22', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State22', 0.55);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State23', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State23', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State23', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State23', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State23', 0.55);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State23', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State23', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State23', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State23', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State23', 0.55);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State24', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State24', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State24', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State24', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State24', 0.55);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State24', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State24', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State24', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State24', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State24', 0.55);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (1, 'State25', 0.95);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (2, 'State25', 0.85);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (3, 'State25', 0.75);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (4, 'State25', 0.65);
INSERT INTO Fraud (policy_id, state, fraud_score) VALUES (5, 'State25', 0.55);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (1, 'State25', 0.95);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (2, 'State25', 0.85);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (3, 'State25', 0.75);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (4, 'State25', 0.65);
INSERT INTO [Fraud] ([policy_id], [state], [fraud_score]) VALUES (5, 'State25', 0.55);
```
