---
title: "Tìm bệnh nhân hồi phục sau COVID"
slug: "tim-benh-nhan-hoi-phuc-sau-covid"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "DATE FUNCTION", "GROUP BY", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `patients`

| Column Name | Type |
| :--- | :--- |
| patient_id | int |
| patient_name | varchar |
| age | int |

`patient_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một bệnh nhân, bao gồm mã bệnh nhân, tên và độ tuổi.

Bảng: `covid_tests`

| Column Name | Type |
| :--- | :--- |
| test_id | int |
| patient_id | int |
| test_date | date |
| result | varchar |

`test_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một lần xét nghiệm COVID của bệnh nhân, bao gồm ngày xét nghiệm `test_date` và kết quả xét nghiệm `result` (`'Positive'` hoặc `'Negative'`).

Một bệnh nhân được xem là **đã hồi phục** nếu họ:
1. Có ít nhất một kết quả xét nghiệm dương tính (`'Positive'`).
2. Sau ngày có kết quả dương tính đầu tiên, họ có ít nhất một kết quả xét nghiệm âm tính (`'Negative'`).

Thời gian hồi phục (`recovery_time`) được tính bằng số ngày từ **ngày có kết quả dương tính đầu tiên** đến **ngày có kết quả âm tính đầu tiên sau ngày dương tính đầu tiên đó**.

Viết một giải pháp SQL để tìm tất cả các bệnh nhân đã hồi phục.

Trả về bảng kết quả gồm các cột `patient_id`, `patient_name`, `age`, `recovery_time` được sắp xếp theo:
1. `recovery_time` tăng dần,
2. `patient_name` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `patients`:

| patient_id | patient_name | age |
| :--- | :--- | :--- |
| 1 | Alice Smith | 28 |
| 2 | Bob Jones | 45 |
| 3 | Charlie Brown | 35 |
| 4 | David Miller | 52 |

Bảng `covid_tests`:

| test_id | patient_id | test_date | result |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2023-01-05 | Positive |
| 2 | 1 | 2023-01-12 | Positive |
| 3 | 1 | 2023-01-19 | Negative |
| 4 | 2 | 2023-02-01 | Positive |
| 5 | 2 | 2023-02-15 | Negative |
| 6 | 3 | 2023-03-01 | Negative |
| 7 | 3 | 2023-03-10 | Positive |
| 8 | 4 | 2023-04-01 | Positive |

#### Kết quả đầu ra (Output):

| patient_id | patient_name | age | recovery_time |
| :--- | :--- | :--- | :--- |
| 1 | Alice Smith | 28 | 14 |
| 2 | Bob Jones | 45 | 14 |

#### Giải thích:

- Alice Smith: Dương tính đầu tiên ngày 2023-01-05. Âm tính đầu tiên sau đó là ngày 2023-01-19. Số ngày = 14 ngày.
- Bob Jones: Dương tính đầu tiên ngày 2023-02-01. Âm tính đầu tiên sau đó là ngày 2023-02-15. Số ngày = 14 ngày. Cả hai cùng có `recovery_time = 14`, Alice đứng trước Bob do tên xếp theo bảng chữ cái.
- Charlie Brown: Âm tính trước (2023-03-01), sau đó mới dương tính (2023-03-10) và chưa có kết quả âm tính sau đó nên chưa hồi phục.
- David Miller: Chỉ có kết quả dương tính, chưa có kết quả âm tính nào sau đó.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH first_positive AS (
    SELECT
        patient_id,
        MIN(test_date) AS first_pos_date
    FROM covid_tests
    WHERE result = 'Positive'
    GROUP BY patient_id
),
first_negative AS (
    SELECT
        t.patient_id,
        MIN(t.test_date) AS first_neg_date
    FROM covid_tests t
    JOIN first_positive p ON t.patient_id = p.patient_id AND t.test_date > p.first_pos_date
    WHERE t.result = 'Negative'
    GROUP BY t.patient_id
)
SELECT
    p.patient_id,
    p.patient_name,
    p.age,
    DATEDIFF(n.first_neg_date, fp.first_pos_date) AS recovery_time
FROM first_positive fp
JOIN first_negative n ON fp.patient_id = n.patient_id
JOIN patients p ON fp.patient_id = p.patient_id
ORDER BY recovery_time ASC, p.patient_name ASC;
```

```sql:solution:mssql
WITH first_positive AS (
    SELECT
        [patient_id],
        MIN([test_date]) AS first_pos_date
    FROM [covid_tests]
    WHERE [result] = 'Positive'
    GROUP BY [patient_id]
),
first_negative AS (
    SELECT
        t.[patient_id],
        MIN(t.[test_date]) AS first_neg_date
    FROM [covid_tests] t
    JOIN first_positive p ON t.[patient_id] = p.[patient_id] AND t.[test_date] > p.first_pos_date
    WHERE t.[result] = 'Negative'
    GROUP BY t.[patient_id]
)
SELECT
    p.[patient_id],
    p.[patient_name],
    p.[age],
    DATEDIFF(day, fp.first_pos_date, n.first_neg_date) AS [recovery_time]
FROM first_positive fp
JOIN first_negative n ON fp.[patient_id] = n.[patient_id]
JOIN [patients] p ON fp.[patient_id] = p.[patient_id]
ORDER BY [recovery_time] ASC, p.[patient_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS patients (
    patient_id INT,
    patient_name VARCHAR(255),
    age INT
);

CREATE TABLE IF NOT EXISTS covid_tests (
    test_id INT,
    patient_id INT,
    test_date DATE,
    result VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'patients')
CREATE TABLE [patients] (
    [patient_id] INT,
    [patient_name] VARCHAR(255),
    [age] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'covid_tests')
CREATE TABLE [covid_tests] (
    [test_id] INT,
    [patient_id] INT,
    [test_date] DATE,
    [result] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Alice Smith', 28);
INSERT INTO patients (patient_id, patient_name, age) VALUES (2, 'Bob Jones', 45);
INSERT INTO patients (patient_id, patient_name, age) VALUES (3, 'Charlie Brown', 35);
INSERT INTO patients (patient_id, patient_name, age) VALUES (4, 'David Miller', 52);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-05', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-12', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 1, '2023-01-19', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (4, 2, '2023-02-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (5, 2, '2023-02-15', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (6, 3, '2023-03-01', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (7, 3, '2023-03-10', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (8, 4, '2023-04-01', 'Positive');
```

```testcase:001-sample:sample:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Alice Smith', 28);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (2, 'Bob Jones', 45);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (3, 'Charlie Brown', 35);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (4, 'David Miller', 52);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-05', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-12', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 1, '2023-01-19', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (4, 2, '2023-02-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (5, 2, '2023-02-15', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (6, 3, '2023-03-01', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (7, 3, '2023-03-10', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (8, 4, '2023-04-01', 'Positive');
```

```testcase:002-sample:sample:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Fast Recover', 20);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-05-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-05-02', 'Negative');
```

```testcase:002-sample:sample:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Fast Recover', 20);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-05-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-05-02', 'Negative');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Same Day', 30);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-01', 'Negative');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Same Day', 30);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-01', 'Negative');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'P1', 25);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-05', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 1, '2023-01-10', 'Negative');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'P1', 25);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-05', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 1, '2023-01-10', 'Negative');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'P1', 35);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-05', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 1, '2023-01-10', 'Negative');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'P1', 35);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-05', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 1, '2023-01-10', 'Negative');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Always Neg', 40);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-10', 'Negative');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Always Neg', 40);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-10', 'Negative');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Always Pos', 45);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-10', 'Positive');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Always Pos', 45);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-10', 'Positive');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Leap Year', 50);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2024-02-28', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2024-03-01', 'Negative');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Leap Year', 50);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2024-02-28', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2024-03-01', 'Negative');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Year Cross', 60);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2022-12-25', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-05', 'Negative');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Year Cross', 60);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2022-12-25', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-05', 'Negative');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Long COVID', 70);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-04-11', 'Negative');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Long COVID', 70);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-04-11', 'Negative');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Zoe', 22);
INSERT INTO patients (patient_id, patient_name, age) VALUES (2, 'Amy', 22);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-08', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 2, '2023-02-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (4, 2, '2023-02-08', 'Negative');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Zoe', 22);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (2, 'Amy', 22);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-08', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 2, '2023-02-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (4, 2, '2023-02-08', 'Negative');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Reinfected', 33);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-10', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 1, '2023-06-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (4, 1, '2023-06-15', 'Negative');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Reinfected', 33);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-10', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 1, '2023-06-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (4, 1, '2023-06-15', 'Negative');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'No Tests', 30);
INSERT INTO patients (patient_id, patient_name, age) VALUES (2, 'Tested', 30);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 2, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 2, '2023-01-08', 'Negative');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'No Tests', 30);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (2, 'Tested', 30);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 2, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 2, '2023-01-08', 'Negative');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (999, 'High ID', 40);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1000001, 999, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1000002, 999, '2023-01-11', 'Negative');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (999, 'High ID', 40);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1000001, 999, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1000002, 999, '2023-01-11', 'Negative');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'P1', 20);
INSERT INTO patients (patient_id, patient_name, age) VALUES (2, 'P2', 30);
INSERT INTO patients (patient_id, patient_name, age) VALUES (3, 'P3', 40);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-20', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 2, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (4, 2, '2023-01-10', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (5, 3, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (6, 3, '2023-01-05', 'Negative');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'P1', 20);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (2, 'P2', 30);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (3, 'P3', 40);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-20', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 2, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (4, 2, '2023-01-10', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (5, 3, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (6, 3, '2023-01-05', 'Negative');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Unordered', 28);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-15', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-05', 'Positive');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Unordered', 28);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-15', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-05', 'Positive');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Unresolved', 55);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-10', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 1, '2023-01-20', 'Positive');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Unresolved', 55);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-10', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 1, '2023-01-20', 'Positive');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Infant', 1);
INSERT INTO patients (patient_id, patient_name, age) VALUES (2, 'Centenarian', 101);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-07', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 2, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (4, 2, '2023-01-14', 'Negative');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Infant', 1);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (2, 'Centenarian', 101);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-07', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 2, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (4, 2, '2023-01-14', 'Negative');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Untested', 25);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Untested', 25);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'John Smith', 30);
INSERT INTO patients (patient_id, patient_name, age) VALUES (2, 'John Smith', 40);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-10', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 2, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (4, 2, '2023-01-15', 'Negative');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'John Smith', 30);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (2, 'John Smith', 40);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-10', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 2, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (4, 2, '2023-01-15', 'Negative');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Intermittent', 35);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-08', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 1, '2023-01-15', 'Positive');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Intermittent', 35);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-08', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 1, '2023-01-15', 'Positive');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Next Day', 22);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-09-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-09-02', 'Negative');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Next Day', 22);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-09-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-09-02', 'Negative');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO patients (patient_id, patient_name, age) VALUES (1, 'Patient Alpha', 25);
INSERT INTO patients (patient_id, patient_name, age) VALUES (2, 'Patient Beta', 35);
INSERT INTO patients (patient_id, patient_name, age) VALUES (3, 'Patient Gamma', 45);
INSERT INTO patients (patient_id, patient_name, age) VALUES (4, 'Patient Delta', 55);
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (2, 1, '2023-01-08', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (3, 2, '2023-02-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (4, 2, '2023-02-15', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (5, 3, '2023-03-01', 'Negative');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (6, 3, '2023-03-10', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (7, 4, '2023-04-01', 'Positive');
INSERT INTO covid_tests (test_id, patient_id, test_date, result) VALUES (8, 4, '2023-04-20', 'Negative');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (1, 'Patient Alpha', 25);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (2, 'Patient Beta', 35);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (3, 'Patient Gamma', 45);
INSERT INTO [patients] ([patient_id], [patient_name], [age]) VALUES (4, 'Patient Delta', 55);
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (1, 1, '2023-01-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (2, 1, '2023-01-08', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (3, 2, '2023-02-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (4, 2, '2023-02-15', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (5, 3, '2023-03-01', 'Negative');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (6, 3, '2023-03-10', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (7, 4, '2023-04-01', 'Positive');
INSERT INTO [covid_tests] ([test_id], [patient_id], [test_date], [result]) VALUES (8, 4, '2023-04-20', 'Negative');
```
