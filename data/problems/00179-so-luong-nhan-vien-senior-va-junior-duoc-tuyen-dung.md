---
title: "Số lượng nhân viên Senior và Junior được tuyển dụng"
slug: "so-luong-nhan-vien-senior-va-junior-duoc-tuyen-dung"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "UNION", "AGGREGATION"]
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
Mỗi dòng chứa thông tin về mã ứng viên `employee_id`, mức kinh nghiệm `experience`, và mức lương mong muốn hàng tháng `salary`.

Một công ty có ngân sách tối đa là `$70,000` để tuyển dụng nhân sự mới.  
Tiêu chí tuyển dụng của công ty như sau:
1. **Ưu tiên tuyển các ứng viên Senior trước**: Liên tục tuyển ứng viên Senior có mức lương thấp nhất cho đến khi không thể tuyển thêm bất kỳ ứng viên Senior nào nữa trong ngân sách `$70,000`.
2. **Sử dụng số tiền ngân sách còn lại để tuyển ứng viên Junior**: Sau khi đã tuyển tối đa số ứng viên Senior, số tiền ngân sách còn lại sẽ dùng để tuyển ứng viên Junior có mức lương thấp nhất cho đến khi không thể tuyển thêm được nữa.

Viết giải pháp SQL để đếm số lượng ứng viên Senior và Junior được tuyển dụng theo tiêu chí trên.

Bảng kết quả phải bao gồm **cả hai dòng** `'Senior'` và `'Junior'` (kể cả khi số lượng được tuyển dụng là `0`).

Trả về bảng kết quả gồm: `experience`, `accepted_candidates` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Candidates`:

| employee_id | experience | salary |
| :--- | :--- | :--- |
| 1 | Junior | 10000 |
| 9 | Junior | 10000 |
| 2 | Senior | 20000 |
| 11 | Senior | 20000 |
| 13 | Senior | 50000 |
| 4 | Junior | 40000 |

#### Kết quả đầu ra (Output):

| experience | accepted_candidates |
| :--- | :--- |
| Senior | 2 |
| Junior | 2 |

#### Giải thích:

- Xét các ứng viên Senior: ID 2 (lương 20000), ID 11 (20000), ID 13 (50000).  
  Tuyển 2 ứng viên lương thấp nhất là ID 2 và ID 11: Tổng chi phí là $40,000 <= $70,000.  
  Nếu tuyển thêm ID 13 thì tổng là $90,000 > $70,000 -> Không đủ ngân sách. Vậy tuyển được 2 Senior.
- Ngân sách còn lại: $70,000 - $40,000 = $30,000.
- Xét các ứng viên Junior: ID 1 (lương 10000), ID 9 (10000), ID 4 (40000).  
  Tuyển 2 ứng viên lương thấp nhất là ID 1 và ID 9: Tổng chi phí là $20,000 <= $30,000.  
  Ngân sách còn lại $10,000 không đủ tuyển thêm ID 4 (cần $40,000). Vậy tuyển được 2 Junior.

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
    SELECT *
    FROM SeniorRunning
    WHERE cum_sum <= 70000
),
RemainingBudget AS (
    SELECT 70000 - COALESCE(MAX(cum_sum), 0) AS rem
    FROM AcceptedSeniors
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
    SELECT j.*
    FROM JuniorRunning j
    CROSS JOIN RemainingBudget r
    WHERE j.cum_sum <= r.rem
)
SELECT 'Senior' AS experience, COUNT(*) AS accepted_candidates FROM AcceptedSeniors
UNION ALL
SELECT 'Junior' AS experience, COUNT(*) AS accepted_candidates FROM AcceptedJuniors;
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
    SELECT *
    FROM SeniorRunning
    WHERE cum_sum <= 70000
),
RemainingBudget AS (
    SELECT 70000 - COALESCE(MAX(cum_sum), 0) AS rem
    FROM AcceptedSeniors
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
    SELECT j.*
    FROM JuniorRunning j
    CROSS JOIN RemainingBudget r
    WHERE j.cum_sum <= r.rem
)
SELECT 'Senior' AS experience, COUNT(*) AS accepted_candidates FROM AcceptedSeniors
UNION ALL
SELECT 'Junior' AS experience, COUNT(*) AS accepted_candidates FROM AcceptedJuniors;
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
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '10000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '20000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('11', 'Senior', '20000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('13', 'Senior', '50000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Junior', '40000');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '20000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('11', 'Senior', '20000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('13', 'Senior', '50000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Junior', '40000');
```

```testcase:002-sample:sample:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '10000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '10000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '80000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('11', 'Senior', '80000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('13', 'Senior', '80000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Junior', '40000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '80000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('11', 'Senior', '80000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('13', 'Senior', '80000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Junior', '40000');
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
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '17000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '12000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '9000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '8000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '38000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '24000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '33000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '8000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '42000');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '17000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '12000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '9000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '8000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '38000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '24000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '33000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '8000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '42000');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '21000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '19000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '41000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '20000');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '21000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '19000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '41000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '20000');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '24000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '25000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '40000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '36000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '13000');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '24000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '25000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '40000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '36000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '13000');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '26000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '15000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '43000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '44000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '42000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '21000');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '26000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '15000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '43000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '44000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '42000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '21000');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '15000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '16000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '17000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '10000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '24000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '6000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '8000');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '15000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '16000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '17000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '24000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '6000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '8000');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '35000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '11000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '8000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '39000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '42000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '40000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '6000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '35000');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '35000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '11000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '8000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '39000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '42000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '40000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '6000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '35000');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '9000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '12000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '40000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '5000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '10000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '38000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '41000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '21000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '16000');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '9000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '12000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '40000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '5000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '10000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '38000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '41000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '21000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '16000');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '26000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '19000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '14000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '45000');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '26000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '19000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '14000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '45000');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '12000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '38000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '38000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '14000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '45000');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '12000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '38000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '38000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '14000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '45000');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '11000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '43000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '30000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '37000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '33000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '41000');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '11000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '43000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '30000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '37000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '33000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '41000');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '44000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '7000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '34000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '35000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '40000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '27000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '11000');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '44000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '7000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '34000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '35000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '40000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '27000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '11000');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '44000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '16000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '30000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '11000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '9000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '6000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '17000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '13000');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '44000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '16000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '30000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '11000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '9000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '6000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '17000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '13000');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '9000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '40000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '20000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '12000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '27000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '19000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '13000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '42000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '23000');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '9000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '40000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '20000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '12000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '27000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '19000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '13000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '42000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '23000');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '45000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '44000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '26000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '15000');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '45000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '44000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '26000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '15000');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '45000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '21000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '14000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '16000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '15000');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '45000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '21000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '14000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '16000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '15000');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '36000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '39000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '41000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '24000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '26000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '37000');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '36000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '39000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '41000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '24000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '26000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '37000');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '17000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '18000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '17000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '15000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '44000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '41000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '13000');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '17000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '18000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '17000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '15000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '44000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '41000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '13000');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '30000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '7000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '38000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '18000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '19000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '28000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '38000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '24000');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '30000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '7000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '38000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '18000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '19000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '28000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '38000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '24000');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '8000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '5000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '39000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '26000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '12000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('6', 'Senior', '18000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('7', 'Junior', '43000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('8', 'Senior', '8000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('9', 'Junior', '24000');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '8000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '5000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '39000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '26000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '12000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('6', 'Senior', '18000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('7', 'Junior', '43000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('8', 'Senior', '8000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('9', 'Junior', '24000');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '9000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '34000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '18000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '37000');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '9000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '34000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '18000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '37000');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('1', 'Junior', '17000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('2', 'Senior', '40000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('3', 'Junior', '26000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('4', 'Senior', '32000');
INSERT INTO Candidates (employee_id, experience, salary) VALUES ('5', 'Junior', '44000');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('1', 'Junior', '17000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('2', 'Senior', '40000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('3', 'Junior', '26000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('4', 'Senior', '32000');
INSERT INTO [Candidates] ([employee_id], [experience], [salary]) VALUES ('5', 'Junior', '44000');
```
