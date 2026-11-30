---
title: "Tìm các ca làm việc chồng chéo"
slug: "tim-cac-ca-lam-viec-chong-cheo"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `EmployeeShifts`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| start_time | time |
| end_time | time |

`(employee_id, start_time)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về các ca làm việc của nhân viên trong một ngày cụ thể, bao gồm mã nhân viên `employee_id`, thời gian bắt đầu `start_time` và thời gian kết thúc `end_time`.

Viết một giải pháp SQL để đếm số cặp **ca làm việc chồng chéo** (`overlapping_shifts`) của mỗi nhân viên.  
Hai ca làm việc được coi là chồng chéo nếu ca thứ nhất có thời gian bắt đầu trước ca thứ hai (`start_time_1 < start_time_2`) và thời gian kết thúc của ca thứ nhất muộn hơn thời gian bắt đầu của ca thứ hai (`end_time_1 > start_time_2`).

Chỉ hiển thị những nhân viên có ít nhất một cặp ca làm việc chồng chéo (`overlapping_shifts > 0`).

Trả về bảng kết quả gồm các cột `employee_id` và `overlapping_shifts` sắp xếp theo `employee_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `EmployeeShifts`:

| employee_id | start_time | end_time |
| :--- | :--- | :--- |
| 1 | 08:00:00 | 12:00:00 |
| 1 | 11:00:00 | 15:00:00 |
| 1 | 14:00:00 | 18:00:00 |
| 2 | 09:00:00 | 17:00:00 |
| 2 | 16:00:00 | 20:00:00 |
| 3 | 10:00:00 | 12:00:00 |
| 3 | 13:00:00 | 15:00:00 |
| 3 | 16:00:00 | 18:00:00 |
| 4 | 08:00:00 | 10:00:00 |
| 4 | 09:00:00 | 11:00:00 |

#### Kết quả đầu ra (Output):

| employee_id | overlapping_shifts |
| :--- | :--- |
| 1 | 2 |
| 2 | 1 |
| 4 | 1 |

#### Giải thích:
- Nhân viên 1: Có 3 ca làm việc:
  - Ca 1 (08:00:00 - 12:00:00) chồng chéo với Ca 2 (11:00:00 - 15:00:00) vì 12:00:00 > 11:00:00.
  - Ca 2 (11:00:00 - 15:00:00) chồng chéo với Ca 3 (14:00:00 - 18:00:00) vì 15:00:00 > 14:00:00.
  - Ca 1 không chồng chéo với Ca 3.
  - Tổng số cặp ca chồng chéo là 2.
- Nhân viên 2: Có 2 ca làm việc (09:00:00 - 17:00:00) và (16:00:00 - 20:00:00) chồng chéo nhau. Tổng cộng 1 cặp.
- Nhân viên 3: Các ca làm việc (10:00:00 - 12:00:00), (13:00:00 - 15:00:00), (16:00:00 - 18:00:00) hoàn toàn không chồng chéo nhau, do đó không xuất hiện trong bảng kết quả.
- Nhân viên 4: Có 2 ca chồng chéo nhau, tổng cộng 1 cặp.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    t1.employee_id,
    COUNT(*) AS overlapping_shifts
FROM EmployeeShifts t1
JOIN EmployeeShifts t2
    ON t1.employee_id = t2.employee_id
    AND t1.start_time < t2.start_time
    AND t1.end_time > t2.start_time
GROUP BY t1.employee_id
ORDER BY t1.employee_id ASC;
```

```sql:solution:mssql
SELECT
    t1.[employee_id],
    COUNT(*) AS overlapping_shifts
FROM [EmployeeShifts] t1
JOIN [EmployeeShifts] t2
    ON t1.[employee_id] = t2.[employee_id]
    AND t1.[start_time] < t2.[start_time]
    AND t1.[end_time] > t2.[start_time]
GROUP BY t1.[employee_id]
ORDER BY t1.[employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS EmployeeShifts (
    employee_id INT,
    start_time TIME,
    end_time TIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'EmployeeShifts')
CREATE TABLE [EmployeeShifts] (
    [employee_id] INT,
    [start_time] TIME,
    [end_time] TIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '11:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '14:00:00', '18:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '09:00:00', '17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '16:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '10:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '13:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '16:00:00', '18:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '08:00:00', '10:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '09:00:00', '11:00:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '11:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '14:00:00', '18:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '09:00:00', '17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '16:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '10:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '13:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '16:00:00', '18:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '08:00:00', '10:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '09:00:00', '11:00:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '08:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '12:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (20, '08:00:00', '10:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '08:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '12:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (20, '08:00:00', '10:00:00');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '09:00:00', '17:00:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '09:00:00', '17:00:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '12:00:00', '16:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '12:00:00', '16:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '09:00:00', '17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '10:00:00', '18:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '09:00:00', '17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '10:00:00', '18:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '08:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '10:00:00', '12:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '08:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '10:00:00', '12:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '10:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '11:00:00', '13:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '09:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '12:00:00', '14:00:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '10:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '11:00:00', '13:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '09:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '12:00:00', '14:00:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (100, '06:00:00', '18:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (100, '07:00:00', '19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (100, '08:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (100, '09:00:00', '21:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (100, '06:00:00', '18:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (100, '07:00:00', '19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (100, '08:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (100, '09:00:00', '21:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '12:00:01');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '12:00:00', '16:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '12:00:01');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '12:00:00', '16:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (999999, '01:00:00', '05:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (999999, '04:00:00', '08:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (999999, '01:00:00', '05:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (999999, '04:00:00', '08:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '10:00:00', '14:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '07:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '08:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '09:00:00', '17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '08:00:00', '10:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '12:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '15:00:00', '18:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '10:00:00', '14:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '07:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '08:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '09:00:00', '17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '08:00:00', '10:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '12:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '15:00:00', '18:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '08:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '10:00:00', '13:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '12:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '14:00:00', '17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '16:00:00', '19:00:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '08:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '10:00:00', '13:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '12:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '14:00:00', '17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '16:00:00', '19:00:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '17:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '12:00:00', '17:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '17:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '12:00:00', '17:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '08:00:00', '09:30:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '09:00:00', '10:30:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '10:00:00', '11:30:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '08:00:00', '09:30:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '09:00:00', '10:30:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '10:00:00', '11:30:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '13:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '11:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '13:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '11:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '13:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (6, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (6, '11:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (7, '13:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (8, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (8, '11:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (9, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (9, '13:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (10, '11:00:00', '16:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '13:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '11:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '13:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '11:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '13:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (6, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (6, '11:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (7, '13:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (8, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (8, '11:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (9, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (9, '13:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (10, '11:00:00', '16:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '10:00:00', '10:45:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '10:30:00', '11:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '10:00:00', '10:45:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '10:30:00', '11:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '06:00:00', '22:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '10:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '12:00:00', '14:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '16:00:00', '18:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '06:00:00', '22:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '10:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '12:00:00', '14:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '16:00:00', '18:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '11:59:59');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '12:00:00', '16:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '11:59:59');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '12:00:00', '16:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (55, '08:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (55, '09:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (55, '10:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (55, '11:00:00', '20:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (55, '12:00:00', '20:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (55, '08:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (55, '09:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (55, '10:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (55, '11:00:00', '20:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (55, '12:00:00', '20:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (99, '11:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (11, '09:00:00', '13:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (11, '12:00:00', '16:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (99, '11:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (11, '09:00:00', '13:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (11, '12:00:00', '16:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '18:00:00', '22:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '20:00:00', '23:59:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '18:00:00', '22:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '20:00:00', '23:59:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '10:00:00', '14:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '08:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '10:00:00', '13:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '12:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '08:00:00', '14:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '09:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '10:00:00', '16:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '12:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '10:00:00', '14:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '08:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '10:00:00', '13:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '12:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '08:00:00', '14:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '09:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '10:00:00', '16:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '08:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '12:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (1, '16:00:00', '19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '08:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '12:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (2, '16:00:00', '19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '08:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '12:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (3, '16:00:00', '19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '08:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '12:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (4, '16:00:00', '19:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '08:00:00', '11:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '12:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (5, '16:00:00', '19:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '08:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '12:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (1, '16:00:00', '19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '08:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '12:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (2, '16:00:00', '19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '08:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '12:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (3, '16:00:00', '19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '08:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '12:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (4, '16:00:00', '19:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '08:00:00', '11:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '12:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (5, '16:00:00', '19:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (88, '07:00:00', '14:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (88, '08:00:00', '15:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (88, '09:00:00', '16:00:00');
INSERT INTO EmployeeShifts (employee_id, start_time, end_time) VALUES (88, '10:00:00', '17:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (88, '07:00:00', '14:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (88, '08:00:00', '15:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (88, '09:00:00', '16:00:00');
INSERT INTO [EmployeeShifts] ([employee_id], [start_time], [end_time]) VALUES (88, '10:00:00', '17:00:00');
```
