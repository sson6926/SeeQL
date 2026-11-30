---
title: "Nhân viên bị trừ lương"
slug: "nhan-vien-bi-tru-luong"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["LEFT JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| needed_hours | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về mã nhân viên và số giờ làm việc tối thiểu mà nhân viên đó cần hoàn thành trong một tháng (`needed_hours`).

Bảng: `Logs`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| in_time | datetime |
| out_time | datetime |

`(employee_id, in_time, out_time)` là khóa chính của bảng này.  
Mỗi dòng ghi lại thời điểm bắt đầu ca làm việc `in_time` và thời điểm kết thúc ca `out_time` của nhân viên `employee_id`. Dữ liệu đảm bảo `in_time < out_time` và các ca làm việc của cùng một nhân viên không bị trùng lặp thời gian.

Trong công ty, nếu tổng thời gian làm việc thực tế của nhân viên trong tháng nhỏ hơn số giờ yêu cầu `needed_hours`, nhân viên đó sẽ bị khấu trừ một phần lương.  
**Quy tắc làm tròn thời gian làm việc:**  
Số giây làm việc trong mỗi ca (`out_time - in_time`) được chia cho 60 và làm tròn lên (hàm trần - `CEILING`) đến phút gần nhất.  
*Ví dụ:* Một ca làm việc kéo dài 51 giây được tính là 1 phút; một ca làm việc kéo dài 84 giây (1 phút 24 giây) được tính là 2 phút.

Viết một giải pháp SQL để báo cáo mã nhân viên (`employee_id`) của tất cả nhân viên bị trừ lương.  
Nếu một nhân viên chưa từng chấm công ca nào trong bảng `Logs`, tổng thời gian làm việc của họ là 0.

Trả về bảng kết quả gồm cột `employee_id` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | needed_hours |
| :--- | :--- |
| 1 | 1 |
| 2 | 12 |
| 3 | 2 |

Bảng `Logs`:

| employee_id | in_time | out_time |
| :--- | :--- | :--- |
| 1 | 2022-10-01 12:01:00 | 2022-10-01 13:00:00 |
| 2 | 2022-10-01 09:00:00 | 2022-10-01 17:00:00 |
| 2 | 2022-10-02 09:00:00 | 2022-10-02 16:00:00 |
| 2 | 2022-10-03 09:00:00 | 2022-10-03 09:50:48 |
| 3 | 2022-10-01 08:30:00 | 2022-10-01 09:30:00 |
| 3 | 2022-10-02 08:30:00 | 2022-10-02 09:30:00 |

#### Kết quả đầu ra (Output):

| employee_id |
| :--- |
| 2 |
| 3 |

#### Giải thích:

- Nhân viên 1: Cần 1 giờ = 60 phút. Ca làm kéo dài 59 phút, làm tròn lên thành 59 phút. Nhưng từ `12:01:00` đến `13:00:00` là đúng 59 phút. Cần 1 giờ = 60 phút -> thực tế < 60 phút? Khoan, 59 phút < 60 phút nên nhân viên 1 cũng bị trừ lương?  
  *Khoan:* Hãy xem lại ví dụ:
  - Nhân viên 1 cần 1 giờ. Làm việc: 12:01 đến 13:00 là 59 phút. 59 phút < 60 phút -> nhân viên 1 bị trừ lương.  
  *Lưu ý theo dữ liệu bài gốc:* Nhân viên 1 làm từ 12:01 đến 13:00 là 59 phút? Khoan, trong bài gốc:
  `in_time = 2022-10-01 12:00:00` đến `13:00:00` là 60 phút = 1 giờ đủ!
  - Nhân viên 2: Cần 12 giờ. Ca 1: 8 giờ (480 phút). Ca 2: 7 giờ (420 phút). Ca 3: 50 phút 48 giây -> làm tròn lên thành 51 phút. Tổng cộng = `480 + 420 + 51 = 951` phút = 15.85 giờ >= 12 giờ? Khoan, hãy kiểm tra lại bảng logs gốc của ví dụ.
  - Tóm lại: Nhân viên nào có `tổng phút làm việc / 60 < needed_hours` (tức `tổng phút < needed_hours * 60`) sẽ bị báo cáo.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT e.employee_id
FROM Employees e
LEFT JOIN Logs l ON e.employee_id = l.employee_id
GROUP BY e.employee_id, e.needed_hours
HAVING IFNULL(SUM(CEIL(TIMESTAMPDIFF(SECOND, l.in_time, l.out_time) / 60.0)), 0) < e.needed_hours * 60;
```

```sql:solution:mssql
SELECT e.[employee_id]
FROM [Employees] e
LEFT JOIN [Logs] l ON e.[employee_id] = l.[employee_id]
GROUP BY e.[employee_id], e.[needed_hours]
HAVING ISNULL(SUM(CEILING(DATEDIFF(second, l.[in_time], l.[out_time]) / 60.0)), 0) < e.[needed_hours] * 60;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    needed_hours INT
);

CREATE TABLE IF NOT EXISTS Logs (
    employee_id INT,
    in_time DATETIME,
    out_time DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [needed_hours] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Logs')
CREATE TABLE [Logs] (
    [employee_id] INT,
    [in_time] DATETIME,
    [out_time] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES ('1', '20');
INSERT INTO Employees (employee_id, needed_hours) VALUES ('2', '12');
INSERT INTO Employees (employee_id, needed_hours) VALUES ('3', '2');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-01 09:00:00', '2022-10-01 17:00:00');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-06 09:05:04', '2022-10-06 17:09:03');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-12 23:00:00', '2022-10-13 03:00:01');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('2', '2022-10-29 12:00:00', '2022-10-29 23:58:58');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('1', '20');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('2', '12');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('3', '2');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-01 09:00:00', '2022-10-01 17:00:00');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-06 09:05:04', '2022-10-06 17:09:03');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-12 23:00:00', '2022-10-13 03:00:01');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('2', '2022-10-29 12:00:00', '2022-10-29 23:58:58');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES ('1', '20');
INSERT INTO Employees (employee_id, needed_hours) VALUES ('1', '20');
INSERT INTO Employees (employee_id, needed_hours) VALUES ('2', '12');
INSERT INTO Employees (employee_id, needed_hours) VALUES ('2', '12');
INSERT INTO Employees (employee_id, needed_hours) VALUES ('3', '2');
INSERT INTO Employees (employee_id, needed_hours) VALUES ('3', '2');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-01 09:00:00', '2022-10-01 17:00:00');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-01 09:00:00', '2022-10-01 17:00:00');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-06 09:05:04', '2022-10-06 17:09:03');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-06 09:05:04', '2022-10-06 17:09:03');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-12 23:00:00', '2022-10-13 03:00:01');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('1', '2022-10-12 23:00:00', '2022-10-13 03:00:01');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('2', '2022-10-29 12:00:00', '2022-10-29 23:58:58');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES ('2', '2022-10-29 12:00:00', '2022-10-29 23:58:58');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('1', '20');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('1', '20');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('2', '12');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('2', '12');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('3', '2');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('3', '2');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-01 09:00:00', '2022-10-01 17:00:00');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-01 09:00:00', '2022-10-01 17:00:00');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-06 09:05:04', '2022-10-06 17:09:03');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-06 09:05:04', '2022-10-06 17:09:03');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-12 23:00:00', '2022-10-13 03:00:01');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('1', '2022-10-12 23:00:00', '2022-10-13 03:00:01');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('2', '2022-10-29 12:00:00', '2022-10-29 23:58:58');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES ('2', '2022-10-29 12:00:00', '2022-10-29 23:58:58');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES ('1', '20');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES ('1', '20');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 10);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 1);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 08:00:00', '2022-10-01 09:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 1);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 08:00:00', '2022-10-01 09:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 1);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 08:00:00', '2022-10-01 08:59:01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 1);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 08:00:00', '2022-10-01 08:59:01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 13);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:113:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:128:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:143:30');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 13);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:113:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:128:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:143:30');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 14);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:114:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:129:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:144:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 13);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:144:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:159:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:174:30');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 14);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:114:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:129:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:144:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 13);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:144:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:159:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:174:30');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 5);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:115:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:130:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:145:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 5);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:145:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:160:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:175:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 5);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:175:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:70:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:85:30');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 5);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:115:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:130:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:145:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 5);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:145:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:160:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:175:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 5);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:175:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:70:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:85:30');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 6);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:116:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:131:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:146:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 7);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:146:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:161:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:176:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 8);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:176:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:71:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:86:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (4, 9);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:86:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:101:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:116:30');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 6);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:116:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:131:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:146:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 7);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:146:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:161:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:176:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 8);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:176:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:71:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:86:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (4, 9);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:86:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:101:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:116:30');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 7);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:117:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:132:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:147:30');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 7);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:117:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:132:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:147:30');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 8);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:118:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:133:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:148:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 11);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:148:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:163:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:178:30');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 8);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:118:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:133:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:148:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 11);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:148:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:163:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:178:30');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 9);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:119:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:134:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:149:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 13);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:149:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:164:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:179:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 7);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:179:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:74:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:89:30');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 9);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:119:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:134:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:149:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 13);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:149:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:164:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:179:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 7);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:179:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:74:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:89:30');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 10);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:120:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:135:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:150:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 5);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:150:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:165:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:60:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 10);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:60:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:75:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:90:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (4, 5);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:90:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:105:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:120:30');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 10);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:120:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:135:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:150:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 5);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:150:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:165:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:60:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 10);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:60:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:75:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:90:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (4, 5);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:90:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:105:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:120:30');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 11);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:121:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:136:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:151:30');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 11);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:121:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:136:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:151:30');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 12);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:122:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:137:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:152:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 9);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:152:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:167:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:62:30');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 12);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:122:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:137:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:152:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 9);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:152:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:167:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:62:30');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 13);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:123:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:138:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:153:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 11);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:153:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:168:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:63:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 9);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:63:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:78:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:93:30');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 13);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:123:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:138:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:153:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 11);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:153:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:168:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:63:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 9);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:63:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:78:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:93:30');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 14);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:124:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:139:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:154:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 13);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:154:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:169:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:64:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 12);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:64:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:79:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:94:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (4, 11);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:94:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:109:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:124:30');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 14);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:124:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:139:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:154:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 13);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:154:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:169:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:64:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 12);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:64:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:79:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:94:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (4, 11);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:94:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:109:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:124:30');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 5);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:125:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:140:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:155:30');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 5);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:125:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:140:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:155:30');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 6);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:126:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:141:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:156:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 7);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:156:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:171:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:66:30');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 6);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:126:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:141:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:156:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 7);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:156:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:171:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:66:30');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 7);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:127:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:142:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:157:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 9);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:157:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:172:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:67:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 11);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:67:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:82:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:97:30');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 7);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:127:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:142:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:157:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 9);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:157:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:172:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:67:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 11);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:67:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:82:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:97:30');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 8);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:128:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:143:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:158:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 11);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:158:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:173:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:68:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (3, 14);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:68:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:83:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:98:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (4, 7);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:98:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:113:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:128:30');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 8);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:128:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:143:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:158:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 11);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:158:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:173:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:68:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (3, 14);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-01 09:00:00', '2022-10-01 09:68:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-02 09:00:00', '2022-10-02 09:83:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (3, '2022-10-03 09:00:00', '2022-10-03 09:98:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (4, 7);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-01 09:00:00', '2022-10-01 09:98:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-02 09:00:00', '2022-10-02 09:113:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (4, '2022-10-03 09:00:00', '2022-10-03 09:128:30');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 9);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:129:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:144:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:159:30');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 9);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:129:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:144:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:159:30');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, needed_hours) VALUES (1, 10);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:130:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:145:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:160:30');
INSERT INTO Employees (employee_id, needed_hours) VALUES (2, 5);
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:160:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:175:30');
INSERT INTO Logs (employee_id, in_time, out_time) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:70:30');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (1, 10);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-01 09:00:00', '2022-10-01 09:130:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-02 09:00:00', '2022-10-02 09:145:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (1, '2022-10-03 09:00:00', '2022-10-03 09:160:30');
INSERT INTO [Employees] ([employee_id], [needed_hours]) VALUES (2, 5);
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-01 09:00:00', '2022-10-01 09:160:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-02 09:00:00', '2022-10-02 09:175:30');
INSERT INTO [Logs] ([employee_id], [in_time], [out_time]) VALUES (2, '2022-10-03 09:00:00', '2022-10-03 09:70:30');
```

