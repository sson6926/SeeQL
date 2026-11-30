---
title: "Danh sách nhân viên Senior và Junior được tuyển dụng"
slug: "danh-sach-nhan-vien-senior-va-junior-duoc-tuyen-dung"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "UNION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Candidates`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| experience | ENUM('Senior', 'Junior') |
| salary | int |

`employee_id` là cột có giá trị duy nhất (unique) của bảng này.  
`experience` là kiểu ENUM gồm các giá trị: `'Senior'` và `'Junior'`.  
Mỗi ứng viên có mức lương `salary` được đảm bảo là duy nhất (không có 2 ứng viên nào cùng mức lương).  
Mỗi dòng lưu thông tin về mã ứng viên `employee_id`, mức kinh nghiệm `experience`, và mức lương mong muốn hàng tháng `salary`.

Một công ty có ngân sách tối đa là `$70,000` để tuyển dụng nhân sự mới.  
Tiêu chí tuyển dụng của công ty như sau:
1. **Ưu tiên tuyển các ứng viên Senior trước**: Tuyển ứng viên Senior có mức lương thấp nhất cho đến khi không thể tuyển thêm bất kỳ ứng viên Senior nào nữa trong ngân sách `$70,000`.
2. **Sử dụng số tiền ngân sách còn lại để tuyển ứng viên Junior**: Sau khi đã tuyển tối đa số ứng viên Senior, số tiền ngân sách còn lại sẽ dùng để tuyển ứng viên Junior có mức lương thấp nhất cho đến khi không thể tuyển thêm được nữa.

Viết giải pháp SQL để tìm danh sách `employee_id` của tất cả các ứng viên (cả Senior và Junior) được tuyển dụng theo tiêu chí trên.

Trả về bảng kết quả gồm: `employee_id` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Candidates`:

| employee_id | experience | salary |
| :--- | :--- | :--- |
| 1 | Junior | 10000 |
| 9 | Junior | 15000 |
| 2 | Senior | 20000 |
| 11 | Senior | 16000 |
| 13 | Senior | 50000 |
| 4 | Junior | 40000 |

#### Kết quả đầu ra (Output):

| employee_id |
| :--- |
| 11 |
| 2 |
| 1 |
| 9 |

#### Giải thích:

- Xét các ứng viên Senior: ID 11 (16000), ID 2 (20000), ID 13 (50000).  
  Tuyển 2 ứng viên Senior lương thấp nhất là ID 11 và ID 2: Tổng chi phí là $36,000 <= $70,000.  
  Nếu tuyển thêm ID 13 thì chi phí thành $86,000 > $70,000 -> Không đủ ngân sách.  
- Ngân sách còn lại: $70,000 - $36,000 = $34,000.
- Xét các ứng viên Junior: ID 1 (10000), ID 9 (15000), ID 4 (40000).  
  Tuyển ID 1 và ID 9: Tổng chi phí là $25,000 <= $34,000.  
  Số tiền còn lại $9,000 không đủ tuyển thêm ID 4 (cần $40,000).
- Danh sách ứng viên được tuyển gồm: 11, 2, 1, 9.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH SeniorRunning AS (
    SELECT
        employee_id,
        salary,
        SUM(salary) OVER (ORDER BY salary ASC, employee_id ASC) AS cum_sum
    FROM Candidates
    WHERE experience = 'Senior'
),
AcceptedSeniors AS (
    SELECT employee_id
    FROM SeniorRunning
    WHERE cum_sum <= 70000
),
RemainingBudget AS (
    SELECT 70000 - COALESCE(MAX(cum_sum), 0) AS rem
    FROM SeniorRunning
    WHERE cum_sum <= 70000
),
JuniorRunning AS (
    SELECT
        employee_id,
        salary,
        SUM(salary) OVER (ORDER BY salary ASC, employee_id ASC) AS cum_sum
    FROM Candidates
    WHERE experience = 'Junior'
),
AcceptedJuniors AS (
    SELECT j.employee_id
    FROM JuniorRunning j
    CROSS JOIN RemainingBudget r
    WHERE j.cum_sum <= r.rem
)
SELECT employee_id FROM AcceptedSeniors
UNION ALL
SELECT employee_id FROM AcceptedJuniors;
```

```sql:solution:mssql
WITH SeniorRunning AS (
    SELECT
        [employee_id],
        [salary],
        SUM([salary]) OVER (ORDER BY [salary] ASC, [employee_id] ASC) AS cum_sum
    FROM [Candidates]
    WHERE [experience] = 'Senior'
),
AcceptedSeniors AS (
    SELECT employee_id
    FROM SeniorRunning
    WHERE cum_sum <= 70000
),
RemainingBudget AS (
    SELECT 70000 - COALESCE(MAX(cum_sum), 0) AS rem
    FROM SeniorRunning
    WHERE cum_sum <= 70000
),
JuniorRunning AS (
    SELECT
        [employee_id],
        [salary],
        SUM([salary]) OVER (ORDER BY [salary] ASC, [employee_id] ASC) AS cum_sum
    FROM [Candidates]
    WHERE [experience] = 'Junior'
),
AcceptedJuniors AS (
    SELECT j.employee_id
    FROM JuniorRunning j
    CROSS JOIN RemainingBudget r
    WHERE j.cum_sum <= r.rem
)
SELECT employee_id FROM AcceptedSeniors
UNION ALL
SELECT employee_id FROM AcceptedJuniors;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Candidates (
    employee_id INT,
    experience ENUM('Senior', 'Junior'),
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Candidates')
CREATE TABLE [Candidates] (
    [employee_id] INT,
    [experience] VARCHAR(20),
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '10000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '15000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '20000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('11', 'Senior', '16000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('13', 'Senior', '50000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Junior', '40000');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '15000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '20000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('11', 'Senior', '16000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('13', 'Senior', '50000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Junior', '40000');
```

```testcase:002-sample:sample:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '25000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '10000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '85000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('11', 'Senior', '80000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('13', 'Senior', '90000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Junior', '30000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '25000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '85000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('11', 'Senior', '80000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('13', 'Senior', '90000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Junior', '30000');
```

```testcase:003-sample:sample:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Senior', '70000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Junior', '1000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Senior', '70000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Junior', '1000');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '14010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '10020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '48030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '5040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '44050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '21060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '12070');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '42080');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '37090');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '14010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '10020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '48030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '5040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '44050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '21060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '12070');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '42080');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '37090');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '33010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '20020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '43030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '7040');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '33010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '20020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '43030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '7040');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '13010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '12020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '5030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '46040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '6050');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '13010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '12020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '5030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '46040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '6050');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '13010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '17020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '12030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '16040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '31050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '38060');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '13010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '17020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '12030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '16040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '31050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '38060');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '35010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '46020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '46030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '12040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '22050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '26060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '6070');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '35010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '46020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '46030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '12040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '22050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '26060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '6070');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '19010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '8020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '6030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '30040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '44050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '21060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '37070');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '40080');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '19010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '8020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '6030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '30040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '44050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '21060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '37070');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '40080');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '41010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '29020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '32030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '24040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '43050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '10060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '6070');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '28080');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '19090');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '41010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '29020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '32030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '24040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '43050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '10060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '6070');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '28080');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '19090');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '20010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '27020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '7030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '49040');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '20010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '27020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '7030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '49040');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '32010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '20020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '15030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '7040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '19050');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '32010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '20020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '15030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '7040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '19050');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '49010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '50020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '47030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '32040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '31050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '30060');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '49010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '50020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '47030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '32040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '31050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '30060');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '18010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '29020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '24030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '30040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '25050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '26060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '35070');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '18010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '29020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '24030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '30040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '25050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '26060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '35070');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '39010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '6020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '40030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '34040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '23050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '47060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '24070');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '22080');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '39010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '6020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '40030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '34040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '23050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '47060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '24070');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '22080');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '9010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '11020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '32030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '35040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '16050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '50060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '22070');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '27080');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '24090');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '9010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '11020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '32030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '35040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '16050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '50060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '22070');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '27080');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '24090');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '36010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '17020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '45030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '9040');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '36010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '17020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '45030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '9040');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '7010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '33020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '46030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '28040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '43050');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '7010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '33020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '46030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '28040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '43050');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '45010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '43020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '24030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '9040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '31050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '9060');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '45010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '43020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '24030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '9040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '31050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '9060');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '39010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '37020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '19030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '9040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '44050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '35060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '45070');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '39010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '37020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '19030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '9040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '44050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '35060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '45070');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '31010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '23020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '39030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '31040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '9050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '17060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '7070');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '22080');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '31010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '23020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '39030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '31040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '9050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '17060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '7070');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '22080');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '19010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '38020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '12030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '30040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '11050');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '26060');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '6070');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '42080');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '17090');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '19010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '38020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '12030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '30040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '11050');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '26060');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '6070');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '42080');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '17090');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '31010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '14020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '19030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '25040');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '31010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '14020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '19030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '25040');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '11010');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '7020');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '20030');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '23040');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '47050');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '11010');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '7020');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '20030');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '23040');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '47050');
```
