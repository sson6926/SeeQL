---
title: "Tính phí đỗ xe và thời lượng đỗ"
slug: "tinh-phi-do-xe-va-thoi-luong-do"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "LEFT JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `ParkingTransactions`

| Column Name | Type |
| :--- | :--- |
| lot_id | int |
| car_id | int |
| entry_time | datetime |
| exit_time | datetime |
| fee_paid | decimal |

`(lot_id, car_id, entry_time)` là khóa chính (cụm cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã bãi đỗ xe `lot_id`, mã xe `car_id`, thời điểm vào `entry_time`, thời điểm ra `exit_time` và số tiền phí đỗ xe đã thanh toán `fee_paid`.  
Đề bài đảm bảo một chiếc xe không thể có mặt ở nhiều bãi đỗ xe cùng một lúc.

Viết một giải pháp SQL để tính toán cho **mỗi xe**:
- `total_fee_paid`: Tổng phí đỗ xe đã thanh toán trên **tất cả các bãi đỗ xe**.
- `avg_hourly_fee`: Mức phí trung bình mỗi giờ (tổng phí chia cho tổng thời gian đỗ tính theo giờ), được làm tròn đến `2` chữ số thập phân (`ROUND(..., 2)`).
- `most_time_lot`: Mã bãi đỗ xe `lot_id` mà xe đó đã đỗ với **tổng thời gian nhiều nhất**.

Trả về bảng kết quả gồm các cột `car_id`, `total_fee_paid`, `avg_hourly_fee`, `most_time_lot`, sắp xếp theo `car_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `ParkingTransactions`:

| lot_id | car_id | entry_time | exit_time | fee_paid |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1001 | 2023-06-01 08:00:00 | 2023-06-01 10:30:00 | 5.00 |
| 1 | 1001 | 2023-06-02 11:00:00 | 2023-06-02 12:45:00 | 3.00 |
| 2 | 1001 | 2023-06-01 10:45:00 | 2023-06-01 12:00:00 | 6.00 |
| 2 | 1002 | 2023-06-01 09:00:00 | 2023-06-01 11:30:00 | 4.00 |
| 3 | 1001 | 2023-06-03 07:00:00 | 2023-06-03 09:00:00 | 4.00 |
| 3 | 1002 | 2023-06-02 12:00:00 | 2023-06-02 14:00:00 | 2.00 |

#### Kết quả đầu ra (Output):

| car_id | total_fee_paid | avg_hourly_fee | most_time_lot |
| :--- | :--- | :--- | :--- |
| 1001 | 18.00 | 2.40 | 1 |
| 1002 | 6.00 | 1.33 | 2 |

#### Giải thích:

- Xe 1001:
  - Bãi 1: (08:00 - 10:30 = 2.5 giờ, phí 5.00) + (11:00 - 12:45 = 1.75 giờ, phí 3.00) -> Tổng 4.25 giờ, phí 8.00.
  - Bãi 2: 10:45 - 12:00 = 1.25 giờ, phí 6.00.
  - Bãi 3: 07:00 - 09:00 = 2.00 giờ, phí 4.00.
  - Tổng phí: 18.00; Tổng thời gian: 4.25 + 1.25 + 2.00 = 7.5 giờ. Phí trung bình: 18.00 / 7.5 = 2.40/giờ. Bãi đỗ nhiều thời gian nhất: Bãi 1 (4.25 giờ).
- Xe 1002:
  - Bãi 2: 09:00 - 11:30 = 2.5 giờ, phí 4.00.
  - Bãi 3: 12:00 - 14:00 = 2.0 giờ, phí 2.00.
  - Tổng phí: 6.00; Tổng thời gian: 4.5 giờ. Phí trung bình: 6.00 / 4.5 = 1.33/giờ. Bãi đỗ nhiều thời gian nhất: Bãi 2 (2.5 giờ).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        car_id,
        lot_id,
        SUM(TIMESTAMPDIFF(SECOND, entry_time, exit_time)) AS duration
    FROM ParkingTransactions
    GROUP BY car_id, lot_id
),
P AS (
    SELECT
        *,
        RANK() OVER (
            PARTITION BY car_id
            ORDER BY duration DESC
        ) AS rk
    FROM T
)
SELECT
    t1.car_id,
    SUM(t1.fee_paid) AS total_fee_paid,
    ROUND(
        SUM(t1.fee_paid) / (SUM(TIMESTAMPDIFF(SECOND, t1.entry_time, t1.exit_time)) / 3600.0),
        2
    ) AS avg_hourly_fee,
    t2.lot_id AS most_time_lot
FROM ParkingTransactions t1
LEFT JOIN P t2 ON t1.car_id = t2.car_id AND t2.rk = 1
GROUP BY t1.car_id, t2.lot_id
ORDER BY t1.car_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [car_id],
        [lot_id],
        SUM(DATEDIFF(second, [entry_time], [exit_time])) AS duration
    FROM [ParkingTransactions]
    GROUP BY [car_id], [lot_id]
),
P AS (
    SELECT
        *,
        RANK() OVER (
            PARTITION BY [car_id]
            ORDER BY duration DESC
        ) AS rk
    FROM T
)
SELECT
    t1.[car_id],
    SUM(t1.[fee_paid]) AS total_fee_paid,
    ROUND(
        SUM(t1.[fee_paid]) * 3600.0 / SUM(DATEDIFF(second, t1.[entry_time], t1.[exit_time])),
        2
    ) AS avg_hourly_fee,
    t2.[lot_id] AS most_time_lot
FROM [ParkingTransactions] t1
LEFT JOIN P t2 ON t1.[car_id] = t2.[car_id] AND t2.rk = 1
GROUP BY t1.[car_id], t2.[lot_id]
ORDER BY t1.[car_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS ParkingTransactions (
    lot_id INT,
    car_id INT,
    entry_time DATETIME,
    exit_time DATETIME,
    fee_paid DECIMAL(10, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ParkingTransactions')
CREATE TABLE [ParkingTransactions] (
    [lot_id] INT,
    [car_id] INT,
    [entry_time] DATETIME,
    [exit_time] DATETIME,
    [fee_paid] DECIMAL(10, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 1001, '2023-06-01 08:00:00', '2023-06-01 10:30:00', 5.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 1001, '2023-06-02 11:00:00', '2023-06-02 12:45:00', 3.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 1001, '2023-06-01 10:45:00', '2023-06-01 12:00:00', 6.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 1002, '2023-06-01 09:00:00', '2023-06-01 11:30:00', 4.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (3, 1001, '2023-06-03 07:00:00', '2023-06-03 09:00:00', 4.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (3, 1002, '2023-06-02 12:00:00', '2023-06-02 14:00:00', 2.0);
```

```testcase:001-sample:sample:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 1001, '2023-06-01 08:00:00', '2023-06-01 10:30:00', 5.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 1001, '2023-06-02 11:00:00', '2023-06-02 12:45:00', 3.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 1001, '2023-06-01 10:45:00', '2023-06-01 12:00:00', 6.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 1002, '2023-06-01 09:00:00', '2023-06-01 11:30:00', 4.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (3, 1001, '2023-06-03 07:00:00', '2023-06-03 09:00:00', 4.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (3, 1002, '2023-06-02 12:00:00', '2023-06-02 14:00:00', 2.0);
```

```testcase:002-sample:sample:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 1, '2023-01-01 08:00:00', '2023-01-01 09:00:00', 10.0);
```

```testcase:002-sample:sample:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 1, '2023-01-01 08:00:00', '2023-01-01 09:00:00', 10.0);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 10, '2023-01-01 10:00:00', '2023-01-01 12:00:00', 0.0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 10, '2023-01-01 10:00:00', '2023-01-01 12:00:00', 0.0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 20, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 15.5);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 20, '2023-01-01 12:00:00', '2023-01-01 14:00:00', 20.0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 20, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 15.5);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 20, '2023-01-01 12:00:00', '2023-01-01 14:00:00', 20.0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 30, '2023-01-01 08:00:00', '2023-01-01 09:00:00', 5.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 30, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 5.0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 30, '2023-01-01 08:00:00', '2023-01-01 09:00:00', 5.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 30, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 5.0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 40, '2023-01-01 08:00:00', '2023-01-01 09:30:00', 12.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 40, '2023-01-02 08:00:00', '2023-01-02 09:30:00', 12.0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 40, '2023-01-01 08:00:00', '2023-01-01 09:30:00', 12.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 40, '2023-01-02 08:00:00', '2023-01-02 09:30:00', 12.0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 50, '2023-02-01 10:00:00', '2023-02-01 11:00:00', 10.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 50, '2023-02-02 10:00:00', '2023-02-02 11:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (3, 50, '2023-02-03 10:00:00', '2023-02-03 11:00:00', 30.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (4, 50, '2023-02-04 10:00:00', '2023-02-04 11:00:00', 40.0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 50, '2023-02-01 10:00:00', '2023-02-01 11:00:00', 10.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 50, '2023-02-02 10:00:00', '2023-02-02 11:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (3, 50, '2023-02-03 10:00:00', '2023-02-03 11:00:00', 30.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (4, 50, '2023-02-04 10:00:00', '2023-02-04 11:00:00', 40.0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 60, '2023-01-01 00:00:00', '2023-01-02 00:00:00', 100.0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 60, '2023-01-01 00:00:00', '2023-01-02 00:00:00', 100.0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 71, '2023-03-01 08:00:00', '2023-03-01 10:00:00', 10.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 72, '2023-03-01 08:00:00', '2023-03-01 12:00:00', 20.0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 71, '2023-03-01 08:00:00', '2023-03-01 10:00:00', 10.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 72, '2023-03-01 08:00:00', '2023-03-01 12:00:00', 20.0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 80, '2023-04-01 08:00:00', '2023-04-01 08:30:00', 2.5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 80, '2023-04-01 08:00:00', '2023-04-01 08:30:00', 2.5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 90, '2023-05-01 08:00:00', '2023-05-01 08:06:00', 1.0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 90, '2023-05-01 08:00:00', '2023-05-01 08:06:00', 1.0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 100, '2023-01-01 08:00:00', '2023-01-01 10:00:00', 7.77);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 100, '2023-01-01 11:00:00', '2023-01-01 14:00:00', 11.11);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 100, '2023-01-01 08:00:00', '2023-01-01 10:00:00', 7.77);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 100, '2023-01-01 11:00:00', '2023-01-01 14:00:00', 11.11);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 201, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 202, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (3, 203, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (4, 204, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (5, 205, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (6, 206, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (7, 207, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (8, 208, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (9, 209, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 201, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 202, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (3, 203, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (4, 204, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (5, 205, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (6, 206, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (7, 207, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (8, 208, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (9, 209, '2023-06-01 08:00:00', '2023-06-01 10:00:00', 20.0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 300, '2023-07-01 09:00:00', '2023-07-01 12:00:00', 30.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 300, '2023-07-02 09:00:00', '2023-07-02 11:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (3, 300, '2023-07-03 09:00:00', '2023-07-03 10:00:00', 10.0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 300, '2023-07-01 09:00:00', '2023-07-01 12:00:00', 30.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 300, '2023-07-02 09:00:00', '2023-07-02 11:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (3, 300, '2023-07-03 09:00:00', '2023-07-03 10:00:00', 10.0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 400, '2023-08-01 10:00:00', '2023-08-01 11:00:00', 9.99);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 400, '2023-08-01 10:00:00', '2023-08-01 11:00:00', 9.99);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (5, 501, '2023-09-01 08:00:00', '2023-09-01 12:00:00', 40.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (5, 502, '2023-09-01 13:00:00', '2023-09-01 15:00:00', 20.0);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (5, 501, '2023-09-01 08:00:00', '2023-09-01 12:00:00', 40.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (5, 502, '2023-09-01 13:00:00', '2023-09-01 15:00:00', 20.0);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 600, '2023-10-01 08:00:00', '2023-10-01 09:00:00', 10.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 600, '2023-10-01 10:00:00', '2023-10-01 11:00:00', 20.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (3, 600, '2023-10-01 12:00:00', '2023-10-01 14:00:00', 30.0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 600, '2023-10-01 08:00:00', '2023-10-01 09:00:00', 10.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 600, '2023-10-01 10:00:00', '2023-10-01 11:00:00', 20.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (3, 600, '2023-10-01 12:00:00', '2023-10-01 14:00:00', 30.0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 700, '2023-11-01 08:00:00', '2023-11-01 10:00:00', 50.0);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 700, '2023-11-01 08:00:00', '2023-11-01 10:00:00', 50.0);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 800, '2023-12-01 08:00:00', '2023-12-01 09:00:00', 1.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 800, '2023-12-02 08:00:00', '2023-12-02 09:00:00', 1.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 800, '2023-12-03 08:00:00', '2023-12-03 09:00:00', 1.0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 800, '2023-12-01 08:00:00', '2023-12-01 09:00:00', 1.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 800, '2023-12-02 08:00:00', '2023-12-02 09:00:00', 1.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 800, '2023-12-03 08:00:00', '2023-12-03 09:00:00', 1.0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 901, '2023-05-01 08:00:00', '2023-05-01 12:00:00', 24.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 902, '2023-05-01 08:00:00', '2023-05-01 10:00:00', 12.0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 901, '2023-05-01 08:00:00', '2023-05-01 12:00:00', 24.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 902, '2023-05-01 08:00:00', '2023-05-01 10:00:00', 12.0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 950, '2023-06-01 08:00:00', '2023-06-01 11:00:00', 15.0);
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 950, '2023-06-02 08:00:00', '2023-06-02 10:00:00', 10.0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 950, '2023-06-01 08:00:00', '2023-06-01 11:00:00', 15.0);
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 950, '2023-06-02 08:00:00', '2023-06-02 10:00:00', 10.0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (2, 980, '2023-07-01 07:00:00', '2023-07-01 09:00:00', 8.0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (2, 980, '2023-07-01 07:00:00', '2023-07-01 09:00:00', 8.0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (3, 990, '2023-08-01 14:00:00', '2023-08-01 17:00:00', 15.0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (3, 990, '2023-08-01 14:00:00', '2023-08-01 17:00:00', 15.0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO ParkingTransactions (lot_id, car_id, entry_time, exit_time, fee_paid) VALUES (1, 999, '2023-12-31 22:00:00', '2024-01-01 02:00:00', 50.0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [ParkingTransactions] ([lot_id], [car_id], [entry_time], [exit_time], [fee_paid]) VALUES (1, 999, '2023-12-31 22:00:00', '2024-01-01 02:00:00', 50.0);
```
