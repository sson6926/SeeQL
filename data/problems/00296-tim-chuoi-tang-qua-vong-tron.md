---
title: "Tìm chuỗi tặng quà vòng tròn"
slug: "tim-chuoi-tang-qua-vong-tron"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE CTE", "WINDOW FUNCTION", "RANK"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `SecretSanta`

| Column Name | Type |
| :--- | :--- |
| giver_id | int |
| receiver_id | int |
| gift_value | int |

`(giver_id, receiver_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng đại diện cho một lượt tặng quà trong chương trình Secret Santa giữa hai nhân viên: `giver_id` là mã nhân viên tặng quà, `receiver_id` là mã nhân viên nhận quà, và `gift_value` là giá trị của món quà được tặng.

Một **chuỗi tặng quà vòng tròn** (circular chain) là một chu kỳ tặng quà khép kín thỏa mãn các điều kiện:
- Mỗi nhân viên chỉ tặng quà cho **đúng một** nhân viên khác.
- Mỗi nhân viên chỉ nhận quà từ **đúng một** nhân viên khác.
- Các lượt tặng quà tạo thành một **vòng lặp khép kín** liên tục (ví dụ: nhân viên A tặng quà cho B, B tặng cho C, và C tặng lại cho A).

Viết một giải pháp SQL để tìm độ dài của chuỗi (**chain_length**) và tổng giá trị quà tặng (**total_gift_value**) của các chuỗi tặng quà vòng tròn.  
Đồng thời, gán mã định danh chuỗi (**chain_id**) bằng hàm `RANK()` theo thứ tự ưu tiên:
- `chain_length` giảm dần.
- `total_gift_value` giảm dần.

Trả về bảng kết quả gồm các cột `chain_id`, `chain_length`, và `total_gift_value` sắp xếp theo `chain_length` **giảm dần**, sau đó theo `total_gift_value` **giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `SecretSanta`:

| giver_id | receiver_id | gift_value |
| :--- | :--- | :--- |
| 1 | 2 | 20 |
| 2 | 3 | 30 |
| 3 | 1 | 40 |
| 4 | 5 | 25 |
| 5 | 4 | 35 |

#### Kết quả đầu ra (Output):

| chain_id | chain_length | total_gift_value |
| :--- | :--- | :--- |
| 1 | 3 | 90 |
| 2 | 2 | 60 |

#### Giải thích:
- **Chuỗi 1** liên quan đến các nhân viên 1, 2, và 3:
  - 1 tặng cho 2 (giá trị 20), 2 tặng cho 3 (30), 3 tặng lại cho 1 (40).
  - Độ dài chuỗi `chain_length = 3`. Tổng giá trị quà tặng = `20 + 30 + 40 = 90`.
- **Chuỗi 2** liên quan đến nhân viên 4 và 5:
  - 4 tặng cho 5 (giá trị 25), 5 tặng lại cho 4 (35).
  - Độ dài chuỗi `chain_length = 2`. Tổng giá trị quà tặng = `25 + 35 = 60`.
- Bảng kết quả được xếp hạng theo độ dài chuỗi giảm dần, gán `chain_id = 1` cho chuỗi độ dài 3 và `chain_id = 2` cho chuỗi độ dài 2.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE Chains AS (
    SELECT
        giver_id,
        receiver_id,
        gift_value,
        giver_id AS start_id
    FROM SecretSanta
    UNION ALL
    SELECT
        s.giver_id,
        s.receiver_id,
        s.gift_value,
        c.start_id
    FROM SecretSanta s
    INNER JOIN Chains c
        ON s.giver_id = c.receiver_id
        AND s.giver_id != c.start_id
),
ChainSummary AS (
    SELECT
        start_id,
        COUNT(*) AS chain_length,
        SUM(gift_value) AS total_gift_value
    FROM Chains
    GROUP BY start_id
),
UniqueChains AS (
    SELECT DISTINCT
        chain_length,
        total_gift_value
    FROM ChainSummary
)
SELECT
    RANK() OVER (ORDER BY chain_length DESC, total_gift_value DESC) AS chain_id,
    chain_length,
    total_gift_value
FROM UniqueChains
ORDER BY chain_length DESC, total_gift_value DESC;
```

```sql:solution:mssql
WITH Chains AS (
    SELECT
        giver_id,
        receiver_id,
        gift_value,
        giver_id AS start_id
    FROM [SecretSanta]
    UNION ALL
    SELECT
        s.giver_id,
        s.receiver_id,
        s.gift_value,
        c.start_id
    FROM [SecretSanta] s
    INNER JOIN Chains c
        ON s.giver_id = c.receiver_id
        AND s.giver_id != c.start_id
),
ChainSummary AS (
    SELECT
        start_id,
        COUNT(*) AS chain_length,
        SUM(gift_value) AS total_gift_value
    FROM Chains
    GROUP BY start_id
),
UniqueChains AS (
    SELECT DISTINCT
        chain_length,
        total_gift_value
    FROM ChainSummary
)
SELECT
    RANK() OVER (ORDER BY chain_length DESC, total_gift_value DESC) AS chain_id,
    chain_length,
    total_gift_value
FROM UniqueChains
ORDER BY chain_length DESC, total_gift_value DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS SecretSanta (
    giver_id INT,
    receiver_id INT,
    gift_value INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SecretSanta')
CREATE TABLE [SecretSanta] (
    [giver_id] INT,
    [receiver_id] INT,
    [gift_value] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 1, 40);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 25);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 4, 35);
```

```testcase:001-sample:sample:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 1, 40);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 25);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 4, 35);
```

```testcase:002-sample:sample:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (10, 20, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (20, 10, 50);
```

```testcase:002-sample:sample:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (10, 20, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (20, 10, 50);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 1, 40);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 1, 40);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 100);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 1, 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 100);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 1, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 1, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 3, 50);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 1, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 3, 50);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 25);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 1, 25);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 25);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 3, 25);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 25);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 1, 25);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 25);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 3, 25);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 1, 10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 1, 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 1, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 7, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 5, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (8, 9, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (9, 8, 30);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 1, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 7, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 5, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (8, 9, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (9, 8, 30);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (888888, 999999, 150);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (999999, 888888, 250);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (888888, 999999, 150);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (999999, 888888, 250);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 100000);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 200000);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 1, 300000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 100000);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 200000);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 1, 300000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 40);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 1, 60);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 40);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 1, 60);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 1, 40);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 20);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 1, 40);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 20);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 100);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 100);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 1, 100);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 4, 50);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 100);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 100);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 1, 100);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 4, 50);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (10, 20, 15);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (20, 10, 15);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (10, 20, 15);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (20, 10, 15);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 1, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 3, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 5, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 8, 40);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (8, 7, 40);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 1, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 3, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 5, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 8, 40);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (8, 7, 40);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 1);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 1);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 1, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 1);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 1);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 1, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 7, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 1, 10);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 7, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 1, 10);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 15);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 25);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 1, 35);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 7, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 4, 10);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 15);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 25);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 1, 35);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 7, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 4, 10);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 1000);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 2000);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 3000);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 4000);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 1, 5000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 1000);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 2000);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 3000);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 4000);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 1, 5000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 5);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 1, 5);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 3, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 7, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 8, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (8, 9, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (9, 6, 20);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 5);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 1, 5);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 3, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 7, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 8, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (8, 9, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (9, 6, 20);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 7, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 8, 50);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (8, 1, 50);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 7, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 8, 50);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (8, 1, 50);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 5);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 1, 5);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 3, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 15);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 5, 15);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 8, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (8, 7, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (9, 10, 25);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (10, 9, 25);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 5);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 1, 5);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 3, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 15);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 5, 15);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 8, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (8, 7, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (9, 10, 25);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (10, 9, 25);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 6, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 1, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 8, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (8, 9, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (9, 10, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (10, 11, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (11, 12, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (12, 7, 20);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 6, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 1, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 8, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (8, 9, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (9, 10, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (10, 11, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (11, 12, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (12, 7, 20);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (1, 2, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (2, 3, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (3, 4, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (4, 5, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (5, 1, 10);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (6, 7, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (7, 8, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (8, 9, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (9, 10, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (10, 6, 20);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (11, 12, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (12, 13, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (13, 14, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (14, 15, 30);
INSERT INTO SecretSanta (giver_id, receiver_id, gift_value) VALUES (15, 11, 30);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (1, 2, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (2, 3, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (3, 4, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (4, 5, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (5, 1, 10);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (6, 7, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (7, 8, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (8, 9, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (9, 10, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (10, 6, 20);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (11, 12, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (12, 13, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (13, 14, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (14, 15, 30);
INSERT INTO [SecretSanta] ([giver_id], [receiver_id], [gift_value]) VALUES (15, 11, 30);
```
