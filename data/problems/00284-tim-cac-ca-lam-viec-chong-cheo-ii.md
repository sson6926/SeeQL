---
title: "Tìm các ca làm việc chồng chéo II"
slug: "tim-cac-ca-lam-viec-chong-cheo-ii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "LEAD", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `EmployeeShifts`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| start_time | datetime |
| end_time | datetime |

`(employee_id, start_time)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về các ca làm việc của nhân viên, bao gồm mã nhân viên `employee_id`, thời điểm bắt đầu `start_time` và thời điểm kết thúc `end_time`.

Viết một giải pháp SQL để phân tích các ca làm việc chồng chéo của từng nhân viên:
1. `max_overlapping_shifts`: Số lượng ca làm việc đồng thời tối đa diễn ra tại bất kỳ thời điểm nào của nhân viên đó. Nếu một nhân viên chỉ có các ca không chồng chéo nhau, giá trị này là 1.
2. `total_overlap_duration`: Tổng thời gian chồng chéo (tính bằng **phút**) giữa tất cả các cặp ca làm việc. Ví dụ, nếu trong một khoảng thời gian dài $M$ phút có $k$ ca làm việc cùng diễn ra đồng thời, thì khoảng thời gian này đóng góp $\frac{k \times (k - 1)}{2} \times M$ phút vào tổng thời gian chồng chéo giữa các cặp ca. Nếu không có ca làm việc nào chồng chéo, tổng thời gian là 0.

Trả về bảng kết quả gồm các cột `employee_id`, `max_overlapping_shifts`, và `total_overlap_duration` sắp xếp theo `employee_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `EmployeeShifts`:

| employee_id | start_time | end_time |
| :--- | :--- | :--- |
| 1 | 2023-10-01 09:00:00 | 2023-10-01 17:00:00 |
| 1 | 2023-10-01 15:00:00 | 2023-10-01 23:00:00 |
| 1 | 2023-10-01 16:00:00 | 2023-10-02 00:00:00 |
| 2 | 2023-10-01 09:00:00 | 2023-10-01 17:00:00 |
| 2 | 2023-10-01 11:00:00 | 2023-10-01 19:00:00 |
| 3 | 2023-10-01 09:00:00 | 2023-10-01 17:00:00 |

#### Kết quả đầu ra (Output):

| employee_id | max_overlapping_shifts | total_overlap_duration |
| :--- | :--- | :--- |
| 1 | 3 | 600 |
| 2 | 2 | 360 |
| 3 | 1 | 0 |

#### Giải thích:
- Nhân viên 1:
  - Ca 1: 09:00 - 17:00
  - Ca 2: 15:00 - 23:00
  - Ca 3: 16:00 - 00:00 (ngày hôm sau)
  - Đoạn 15:00 - 16:00 (60 phút): Có 2 ca (Ca 1, Ca 2) trùng nhau $\rightarrow 1 \times 60 = 60$ phút.
  - Đoạn 16:00 - 17:00 (60 phút): Cả 3 ca cùng trùng nhau $\rightarrow \frac{3 \times 2}{2} \times 60 = 3 \times 60 = 180$ phút.
  - Đoạn 17:00 - 23:00 (360 phút): Có 2 ca (Ca 2, Ca 3) trùng nhau $\rightarrow 1 \times 360 = 360$ phút.
  - Tổng thời gian chồng chéo = $60 + 180 + 360 = 600$ phút. Số ca đồng thời tối đa là 3.
- Nhân viên 2:
  - Hai ca trùng nhau từ 11:00 đến 17:00 (6 tiếng = 360 phút). Số ca đồng thời tối đa là 2.
- Nhân viên 3:
  - Chỉ có 1 ca làm việc, không có chồng chéo, nên `max_overlapping_shifts = 1` và `total_overlap_duration = 0`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH EmployeeTimes AS (
    SELECT DISTINCT employee_id, start_time AS t FROM EmployeeShifts
    UNION
    SELECT DISTINCT employee_id, end_time AS t FROM EmployeeShifts
),
Segments AS (
    SELECT
        employee_id,
        t AS start_time,
        LEAD(t) OVER (PARTITION BY employee_id ORDER BY t) AS end_time
    FROM EmployeeTimes
),
SegmentsCount AS (
    SELECT
        s.employee_id,
        s.start_time,
        s.end_time,
        COUNT(*) AS concurrent_count
    FROM Segments s
    JOIN EmployeeShifts e
        ON s.employee_id = e.employee_id
        AND s.start_time >= e.start_time
        AND s.end_time <= e.end_time
    GROUP BY s.employee_id, s.start_time, s.end_time
)
SELECT
    employee_id,
    MAX(concurrent_count) AS max_overlapping_shifts,
    COALESCE(SUM(concurrent_count * (concurrent_count - 1) / 2 * TIMESTAMPDIFF(MINUTE, start_time, end_time)), 0) AS total_overlap_duration
FROM SegmentsCount
GROUP BY employee_id
ORDER BY employee_id ASC;
```

```sql:solution:mssql
WITH EmployeeTimes AS (
    SELECT DISTINCT [employee_id], [start_time] AS t FROM [EmployeeShifts]
    UNION
    SELECT DISTINCT [employee_id], [end_time] AS t FROM [EmployeeShifts]
),
Segments AS (
    SELECT
        [employee_id],
        t AS start_time,
        LEAD(t) OVER (PARTITION BY [employee_id] ORDER BY t) AS end_time
    FROM EmployeeTimes
),
SegmentsCount AS (
    SELECT
        s.[employee_id],
        s.start_time,
        s.end_time,
        COUNT(*) AS concurrent_count
    FROM Segments s
    JOIN [EmployeeShifts] e
        ON s.[employee_id] = e.[employee_id]
        AND s.start_time >= e.[start_time]
        AND s.end_time <= e.[end_time]
    GROUP BY s.[employee_id], s.start_time, s.end_time
)
SELECT
    [employee_id],
    MAX(concurrent_count) AS max_overlapping_shifts,
    COALESCE(SUM(concurrent_count * (concurrent_count - 1) / 2 * DATEDIFF(MINUTE, start_time, end_time)), 0) AS total_overlap_duration
FROM SegmentsCount
GROUP BY [employee_id]
ORDER BY [employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS EmployeeShifts (
    employee_id INT,
    start_time DATETIME,
    end_time DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'EmployeeShifts')
CREATE TABLE [EmployeeShifts] (
    [employee_id] INT,
    [start_time] DATETIME,
    [end_time] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 15:00:00', '2023-10-01 23:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 16:00:00', '2023-10-02 00:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 11:00:00', '2023-10-01 19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 15:00:00', '2023-10-01 23:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 16:00:00', '2023-10-02 00:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 11:00:00', '2023-10-01 19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '2023-10-05 08:00:00', '2023-10-05 12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '2023-10-05 14:00:00', '2023-10-05 18:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '2023-10-05 08:00:00', '2023-10-05 12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '2023-10-05 14:00:00', '2023-10-05 18:00:00');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 12:00:00', '2023-10-01 16:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 12:00:00', '2023-10-01 16:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 08:00:00', '2023-10-01 10:30:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 10:00:00', '2023-10-01 12:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 08:00:00', '2023-10-01 10:30:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 10:00:00', '2023-10-01 12:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 10:00:00', '2023-10-01 14:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 12:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 14:00:00', '2023-10-01 18:00:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 10:00:00', '2023-10-01 14:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 12:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 14:00:00', '2023-10-01 18:00:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 22:00:00', '2023-10-02 06:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-02 04:00:00', '2023-10-02 12:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 22:00:00', '2023-10-02 06:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-02 04:00:00', '2023-10-02 12:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '2023-10-01 08:00:00', '2023-10-01 20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '2023-10-01 09:00:00', '2023-10-01 11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '2023-10-01 15:00:00', '2023-10-01 17:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '2023-10-01 08:00:00', '2023-10-01 20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '2023-10-01 09:00:00', '2023-10-01 11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '2023-10-01 15:00:00', '2023-10-01 17:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '2023-10-01 08:00:00', '2023-10-01 14:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '2023-10-01 09:00:00', '2023-10-01 15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '2023-10-01 10:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '2023-10-01 08:00:00', '2023-10-01 14:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '2023-10-01 09:00:00', '2023-10-01 15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '2023-10-01 10:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-01-01 09:00:00', '2023-01-01 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-01-02 09:00:00', '2023-01-02 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-01-01 09:00:00', '2023-01-01 17:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-01-01 09:00:00', '2023-01-01 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-01-02 09:00:00', '2023-01-02 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-01-01 09:00:00', '2023-01-01 17:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99999, '2023-10-01 10:00:00', '2023-10-01 18:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99999, '2023-10-01 14:00:00', '2023-10-01 22:00:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99999, '2023-10-01 10:00:00', '2023-10-01 18:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99999, '2023-10-01 14:00:00', '2023-10-01 22:00:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 10:00:00', '2023-10-01 11:01:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 12:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 10:00:00', '2023-10-01 11:01:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 12:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 12:00:00', '2023-10-01 20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 14:00:00', '2023-10-01 18:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 12:00:00', '2023-10-01 20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 14:00:00', '2023-10-01 18:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (8, '2023-10-01 20:00:00', '2023-10-02 04:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (8, '2023-10-01 22:00:00', '2023-10-02 06:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (8, '2023-10-01 20:00:00', '2023-10-02 04:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (8, '2023-10-01 22:00:00', '2023-10-02 06:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 00:00:00', '2023-10-01 08:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:01:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 16:01:00', '2023-10-02 00:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 00:00:00', '2023-10-01 08:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:01:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 16:01:00', '2023-10-02 00:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (20, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (20, '2023-10-01 12:00:00', '2023-10-01 20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '2023-10-01 12:00:00', '2023-10-01 20:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (20, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (20, '2023-10-01 12:00:00', '2023-10-01 20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '2023-10-01 12:00:00', '2023-10-01 20:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 14:00:00', '2023-10-01 18:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 14:00:00', '2023-10-01 18:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-31 18:00:00', '2023-11-01 02:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-31 22:00:00', '2023-11-01 06:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-31 18:00:00', '2023-11-01 02:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-31 22:00:00', '2023-11-01 06:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 10:00:00', '2023-10-01 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 09:00:00', '2023-10-01 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 10:00:00', '2023-10-01 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 09:00:00', '2023-10-01 15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 10:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 12:00:00', '2023-10-01 18:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 13:00:00', '2023-10-01 19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '2023-10-01 12:00:00', '2023-10-01 18:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '2023-10-01 14:00:00', '2023-10-01 20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '2023-10-01 13:00:00', '2023-10-01 19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '2023-10-01 15:00:00', '2023-10-01 21:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (6, '2023-10-01 14:00:00', '2023-10-01 20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (6, '2023-10-01 16:00:00', '2023-10-01 22:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 09:00:00', '2023-10-01 15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 10:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 12:00:00', '2023-10-01 18:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 11:00:00', '2023-10-01 17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 13:00:00', '2023-10-01 19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '2023-10-01 12:00:00', '2023-10-01 18:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '2023-10-01 14:00:00', '2023-10-01 20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '2023-10-01 13:00:00', '2023-10-01 19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '2023-10-01 15:00:00', '2023-10-01 21:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (6, '2023-10-01 14:00:00', '2023-10-01 20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (6, '2023-10-01 16:00:00', '2023-10-01 22:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (6, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (8, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (9, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (6, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (8, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (9, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '2023-10-01 08:00:00', '2023-10-01 16:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99, '2023-10-01 08:00:00', '2023-10-01 18:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99, '2023-10-01 09:00:00', '2023-10-01 19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99, '2023-10-01 10:00:00', '2023-10-01 20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99, '2023-10-01 11:00:00', '2023-10-01 21:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99, '2023-10-01 12:00:00', '2023-10-01 22:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99, '2023-10-01 08:00:00', '2023-10-01 18:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99, '2023-10-01 09:00:00', '2023-10-01 19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99, '2023-10-01 10:00:00', '2023-10-01 20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99, '2023-10-01 11:00:00', '2023-10-01 21:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99, '2023-10-01 12:00:00', '2023-10-01 22:00:00');
```
