---
title: "Tìm nhân viên họp quá nhiều thời gian"
slug: "tim-nhan-vien-hop-qua-nhieu-thoi-gian"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["DATE FUNCTION", "GROUP BY", "HAVING", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| employee_name | varchar |
| department | varchar |

`employee_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một nhân viên và phòng ban của họ.

Bảng: `meetings`

| Column Name | Type |
| :--- | :--- |
| meeting_id | int |
| employee_id | int |
| meeting_date | date |
| meeting_type | varchar |
| duration_hours | decimal |

`meeting_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một cuộc họp mà một nhân viên tham gia, bao gồm ngày họp `meeting_date`, loại cuộc họp `meeting_type` (ví dụ: `'Team'`, `'Client'`, `'Training'`) và thời lượng cuộc họp tính bằng giờ `duration_hours`.

Giả sử một tuần làm việc tiêu chuẩn có `40` giờ (tính từ **Thứ Hai đến Chủ Nhật**). Một nhân viên được coi là **họp quá nhiều (meeting-heavy)** trong một tuần nếu tổng thời gian tham gia các cuộc họp trong tuần đó **lớn hơn hoặc bằng 20 giờ** (chiếm $\ge 50\%$ thời gian làm việc tiêu chuẩn).

Viết một giải pháp SQL để tìm tất cả các nhân viên có **ít nhất 2 tuần** họp quá nhiều:
- Tính tổng số giờ họp của mỗi nhân viên trong từng tuần làm việc (từ Thứ Hai đến Chủ Nhật).
- Một tuần là "họp quá nhiều" nếu tổng thời gian họp $\ge 20$ giờ.
- Đếm số tuần họp quá nhiều (`meeting_heavy_weeks`) của từng nhân viên.
- Chỉ giữ lại các nhân viên có `meeting_heavy_weeks >= 2`.

Trả về bảng kết quả gồm các cột `employee_id`, `employee_name`, `department`, `meeting_heavy_weeks` được sắp xếp theo:
1. `meeting_heavy_weeks` giảm dần,
2. `employee_name` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `employees`:

| employee_id | employee_name | department |
| :--- | :--- | :--- |
| 1 | Alice Johnson | Engineering |
| 2 | Bob Smith | Marketing |
| 3 | Carol Davis | Sales |

Bảng `meetings`:

| meeting_id | employee_id | meeting_date | meeting_type | duration_hours |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 2023-10-02 | Team | 10.00 |
| 2 | 1 | 2023-10-04 | Client | 12.00 |
| 3 | 1 | 2023-10-09 | Team | 15.00 |
| 4 | 1 | 2023-10-11 | Client | 6.00 |
| 5 | 2 | 2023-10-02 | Training | 22.00 |
| 6 | 3 | 2023-10-03 | Client | 5.00 |

#### Kết quả đầu ra (Output):

| employee_id | employee_name | department | meeting_heavy_weeks |
| :--- | :--- | :--- | :--- |
| 1 | Alice Johnson | Engineering | 2 |

#### Giải thích:

- Tuần 1 (2023-10-02 đến 2023-10-08):
  - Alice họp $10.00 + 12.00 = 22.00$ giờ ($\ge 20$) -> Đạt tuần 1.
  - Bob họp 22.00 giờ ($\ge 20$) -> Đạt tuần 1.
- Tuần 2 (2023-10-09 đến 2023-10-15):
  - Alice họp $15.00 + 6.00 = 21.00$ giờ ($\ge 20$) -> Đạt tuần 2.
  - Bob không có cuộc họp nào -> 0 giờ.
- Alice có tổng cộng 2 tuần họp quá nhiều ($\ge 2$), do đó xuất hiện trong kết quả. Bob chỉ có 1 tuần nên không đủ điều kiện.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH WeeklyHours AS (
    SELECT
        employee_id,
        YEAR(meeting_date) AS yr,
        WEEK(meeting_date, 1) AS wk,
        SUM(duration_hours) AS total_hours
    FROM meetings
    GROUP BY employee_id, yr, wk
    HAVING total_hours >= 20
),
HeavyCounts AS (
    SELECT
        employee_id,
        COUNT(*) AS meeting_heavy_weeks
    FROM WeeklyHours
    GROUP BY employee_id
    HAVING meeting_heavy_weeks >= 2
)
SELECT
    e.employee_id,
    e.employee_name,
    e.department,
    h.meeting_heavy_weeks
FROM HeavyCounts h
JOIN employees e ON h.employee_id = e.employee_id
ORDER BY h.meeting_heavy_weeks DESC, e.employee_name ASC;
```

```sql:solution:mssql
WITH WeeklyHours AS (
    SELECT
        [employee_id],
        DATEPART(year, [meeting_date]) AS yr,
        DATEPART(iso_week, [meeting_date]) AS wk,
        SUM([duration_hours]) AS total_hours
    FROM [meetings]
    GROUP BY [employee_id], DATEPART(year, [meeting_date]), DATEPART(iso_week, [meeting_date])
    HAVING SUM([duration_hours]) >= 20
),
HeavyCounts AS (
    SELECT
        [employee_id],
        COUNT(*) AS meeting_heavy_weeks
    FROM WeeklyHours
    GROUP BY [employee_id]
    HAVING COUNT(*) >= 2
)
SELECT
    e.[employee_id],
    e.[employee_name],
    e.[department],
    h.[meeting_heavy_weeks]
FROM HeavyCounts h
JOIN [employees] e ON h.[employee_id] = e.[employee_id]
ORDER BY h.[meeting_heavy_weeks] DESC, e.[employee_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS employees (
    employee_id INT,
    employee_name VARCHAR(255),
    department VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS meetings (
    meeting_id INT,
    employee_id INT,
    meeting_date DATE,
    meeting_type VARCHAR(50),
    duration_hours DECIMAL(4, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'employees')
CREATE TABLE [employees] (
    [employee_id] INT,
    [employee_name] VARCHAR(255),
    [department] VARCHAR(100)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'meetings')
CREATE TABLE [meetings] (
    [meeting_id] INT,
    [employee_id] INT,
    [meeting_date] DATE,
    [meeting_type] VARCHAR(50),
    [duration_hours] DECIMAL(4, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Alice Johnson', 'Engineering');
INSERT INTO employees (employee_id, employee_name, department) VALUES (2, 'Bob Smith', 'Marketing');
INSERT INTO employees (employee_id, employee_name, department) VALUES (3, 'Carol Davis', 'Sales');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'Team', 10.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-04', 'Client', 12.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 1, '2023-10-09', 'Team', 15.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 1, '2023-10-11', 'Client', 6.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (5, 2, '2023-10-02', 'Training', 22.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (6, 3, '2023-10-03', 'Client', 5.00);
```

```testcase:001-sample:sample:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Alice Johnson', 'Engineering');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (2, 'Bob Smith', 'Marketing');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (3, 'Carol Davis', 'Sales');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'Team', 10.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-04', 'Client', 12.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 1, '2023-10-09', 'Team', 15.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 1, '2023-10-11', 'Client', 6.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (5, 2, '2023-10-02', 'Training', 22.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (6, 3, '2023-10-03', 'Client', 5.00);
```

```testcase:002-sample:sample:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Hard Worker', 'Dev');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-11-06', 'All', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-11-13', 'All', 25.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 1, '2023-11-20', 'All', 21.00);
```

```testcase:002-sample:sample:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Hard Worker', 'Dev');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-11-06', 'All', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-11-13', 'All', 25.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 1, '2023-11-20', 'All', 21.00);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Under 20', 'Sales');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'T', 10.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-03', 'T', 9.50);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Under 20', 'Sales');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'T', 10.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-03', 'T', 9.50);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Exact 20', 'QA');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'T', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-09', 'T', 20.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Exact 20', 'QA');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'T', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-09', 'T', 20.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Zack', 'Dev');
INSERT INTO employees (employee_id, employee_name, department) VALUES (2, 'Anna', 'Dev');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-09', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 2, '2023-10-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 2, '2023-10-09', 'M', 20.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Zack', 'Dev');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (2, 'Anna', 'Dev');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-09', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 2, '2023-10-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 2, '2023-10-09', 'M', 20.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Week Spanner', 'Ops');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'Mon', 4.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-04', 'Wed', 6.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 1, '2023-10-06', 'Fri', 6.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 1, '2023-10-08', 'Sun', 5.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (5, 1, '2023-10-09', 'NextMon', 21.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Week Spanner', 'Ops');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'Mon', 4.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-04', 'Wed', 6.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 1, '2023-10-06', 'Fri', 6.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 1, '2023-10-08', 'Sun', 5.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (5, 1, '2023-10-09', 'NextMon', 21.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'One Week Only', 'Support');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'All', 30.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'One Week Only', 'Support');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'All', 30.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'E4Weeks', 'D1');
INSERT INTO employees (employee_id, employee_name, department) VALUES (2, 'E2Weeks', 'D2');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-09', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 1, '2023-10-16', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 1, '2023-10-23', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (5, 2, '2023-10-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (6, 2, '2023-10-09', 'M', 20.00);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'E4Weeks', 'D1');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (2, 'E2Weeks', 'D2');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-09', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 1, '2023-10-16', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 1, '2023-10-23', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (5, 2, '2023-10-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (6, 2, '2023-10-09', 'M', 20.00);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'No Meetings', 'Field');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'No Meetings', 'Field');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Multi Year', 'Exec');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2022-10-03', 'M', 25.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-02', 'M', 25.00);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Multi Year', 'Exec');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2022-10-03', 'M', 25.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-02', 'M', 25.00);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Many Short', 'HR');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', '1', 5.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-03', '2', 5.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 1, '2023-10-04', '3', 5.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 1, '2023-10-05', '4', 5.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (5, 1, '2023-10-09', '5', 20.00);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Many Short', 'HR');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', '1', 5.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-03', '2', 5.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 1, '2023-10-04', '3', 5.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 1, '2023-10-05', '4', 5.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (5, 1, '2023-10-09', '5', 20.00);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Marathon', 'IT');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'Hackathon', 36.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-09', 'Hackathon', 36.00);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Marathon', 'IT');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'Hackathon', 36.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-09', 'Hackathon', 36.00);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Emp1', 'D');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Emp1', 'D');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'M', 20.00);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'M', 20.00);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (777777, 'Big ID Emp', 'Core');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 777777, '2023-10-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 777777, '2023-10-09', 'M', 20.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (777777, 'Big ID Emp', 'Core');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 777777, '2023-10-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 777777, '2023-10-09', 'M', 20.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Gapped', 'Finance');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-01-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-06-05', 'M', 20.00);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Gapped', 'Finance');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-01-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-06-05', 'M', 20.00);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Border 20', 'Ops');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-05-01', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-05-08', 'M', 20.00);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Border 20', 'Ops');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-05-01', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-05-08', 'M', 20.00);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Sunday Shift', 'CS');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-08', 'Sun', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-15', 'Sun', 20.00);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Sunday Shift', 'CS');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-08', 'Sun', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-15', 'Sun', 20.00);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Alice', 'DeptA');
INSERT INTO employees (employee_id, employee_name, department) VALUES (2, 'Bob', 'DeptB');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'M', 21.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-09', 'M', 21.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 2, '2023-10-02', 'M', 22.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 2, '2023-10-09', 'M', 22.00);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Alice', 'DeptA');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (2, 'Bob', 'DeptB');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'M', 21.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-09', 'M', 21.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 2, '2023-10-02', 'M', 22.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 2, '2023-10-09', 'M', 22.00);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Alex', 'Design');
INSERT INTO employees (employee_id, employee_name, department) VALUES (2, 'Alex', 'Security');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-09', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 2, '2023-10-02', 'M', 20.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 2, '2023-10-09', 'M', 20.00);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Alex', 'Design');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (2, 'Alex', 'Security');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-09', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 2, '2023-10-02', 'M', 20.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 2, '2023-10-09', 'M', 20.00);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Fractions', 'QA');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'M', 10.75);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-03', 'M', 9.25);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 1, '2023-10-09', 'M', 12.50);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 1, '2023-10-10', 'M', 7.50);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Fractions', 'QA');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'M', 10.75);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-03', 'M', 9.25);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 1, '2023-10-09', 'M', 12.50);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 1, '2023-10-10', 'M', 7.50);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Under 1', 'D');
INSERT INTO employees (employee_id, employee_name, department) VALUES (2, 'Under 2', 'D');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'M', 5.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 2, '2023-10-02', 'M', 10.00);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Under 1', 'D');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (2, 'Under 2', 'D');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'M', 5.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 2, '2023-10-02', 'M', 10.00);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Zero Hr', 'D');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'Cancelled', 0.00);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Zero Hr', 'D');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'Cancelled', 0.00);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO employees (employee_id, employee_name, department) VALUES (1, 'Alice Walker', 'Engineering');
INSERT INTO employees (employee_id, employee_name, department) VALUES (2, 'Brian Hall', 'Marketing');
INSERT INTO employees (employee_id, employee_name, department) VALUES (3, 'Catherine Lee', 'Sales');
INSERT INTO employees (employee_id, employee_name, department) VALUES (4, 'Daniel Craig', 'Product');
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (1, 1, '2023-10-02', 'Team', 12.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (2, 1, '2023-10-04', 'Client', 10.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (3, 1, '2023-10-09', 'Team', 15.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (4, 1, '2023-10-11', 'Client', 8.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (5, 2, '2023-10-02', 'Campaign', 25.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (6, 2, '2023-10-09', 'Campaign', 22.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (7, 2, '2023-10-16', 'Campaign', 21.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (8, 3, '2023-10-02', 'Pitch', 22.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (9, 4, '2023-10-02', 'Design', 10.00);
INSERT INTO meetings (meeting_id, employee_id, meeting_date, meeting_type, duration_hours) VALUES (10, 4, '2023-10-09', 'Design', 10.00);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (1, 'Alice Walker', 'Engineering');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (2, 'Brian Hall', 'Marketing');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (3, 'Catherine Lee', 'Sales');
INSERT INTO [employees] ([employee_id], [employee_name], [department]) VALUES (4, 'Daniel Craig', 'Product');
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (1, 1, '2023-10-02', 'Team', 12.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (2, 1, '2023-10-04', 'Client', 10.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (3, 1, '2023-10-09', 'Team', 15.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (4, 1, '2023-10-11', 'Client', 8.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (5, 2, '2023-10-02', 'Campaign', 25.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (6, 2, '2023-10-09', 'Campaign', 22.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (7, 2, '2023-10-16', 'Campaign', 21.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (8, 3, '2023-10-02', 'Pitch', 22.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (9, 4, '2023-10-02', 'Design', 10.00);
INSERT INTO [meetings] ([meeting_id], [employee_id], [meeting_date], [meeting_type], [duration_hours]) VALUES (10, 4, '2023-10-09', 'Design', 10.00);
```
