---
title: "Bệnh nhân mắc bệnh tiểu đường"
slug: "benh-nhan-mac-benh-tieu-duong"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING", "LIKE"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Patients`

| Column Name | Type |
| :--- | :--- |
| patient_id | int |
| patient_name | varchar |
| conditions | varchar |

`patient_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Cột `conditions` chứa 0 hoặc nhiều mã bệnh, ngăn cách nhau bởi dấu cách.  
Bảng này chứa thông tin về các bệnh nhân trong bệnh viện.

Viết giải pháp SQL để tìm mã bệnh nhân `patient_id`, tên `patient_name` và các bệnh mắc phải `conditions` của những bệnh nhân mắc **Bệnh tiểu đường loại I** (Type I Diabetes).  
Mã bệnh tiểu đường loại I luôn bắt đầu bằng tiền tố `DIAB1`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Patients`:

| patient_id | patient_name | conditions |
| :--- | :--- | :--- |
| 1 | Daniel | YFEV COUGH |
| 2 | Alice | |
| 3 | Bob | DIAB100 MYOP |
| 4 | George | ACNE DIAB100 |
| 5 | Alain | DIAB201 |

#### Kết quả đầu ra (Output):

| patient_id | patient_name | conditions |
| :--- | :--- | :--- |
| 3 | Bob | DIAB100 MYOP |
| 4 | George | ACNE DIAB100 |

#### Giải thích:

- Bob và George đều có mã bệnh bắt đầu bằng tiền tố `DIAB1` (Bob có 'DIAB100' ở đầu chuỗi, George có 'DIAB100' sau dấu cách).
- Alain có mã 'DIAB201' (tiền tố là DIAB2, không phải DIAB1) nên không được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT patient_id, patient_name, conditions
FROM Patients
WHERE conditions LIKE 'DIAB1%' OR conditions LIKE '% DIAB1%';
```

```sql:solution:mssql
SELECT [patient_id], [patient_name], [conditions]
FROM [Patients]
WHERE [conditions] LIKE 'DIAB1%' OR [conditions] LIKE '% DIAB1%';
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Patients (
    patient_id INT,
    patient_name VARCHAR(30),
    conditions VARCHAR(100)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Patients')
CREATE TABLE [Patients] (
    [patient_id] INT,
    [patient_name] VARCHAR(30),
    [conditions] VARCHAR(100)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Daniel', 'YFEV COUGH');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Alice', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Bob', 'DIAB100 MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'George', 'ACNE DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Alain', 'DIAB201');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Daniel', 'YFEV COUGH');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Alice', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Bob', 'DIAB100 MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'George', 'ACNE DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Alain', 'DIAB201');
```

```testcase:002-sample:sample:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Daniel', 'YFEV COUGH');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Daniel', 'YFEV COUGH');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Alice', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Alice', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Bob', 'DIAB100 MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Bob', 'DIAB100 MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'George', 'ACNE DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'George', 'ACNE DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Alain', 'DIAB201');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Alain', 'DIAB201');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Daniel', 'YFEV COUGH');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Daniel', 'YFEV COUGH');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Alice', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Alice', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Bob', 'DIAB100 MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Bob', 'DIAB100 MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'George', 'ACNE DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'George', 'ACNE DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Alain', 'DIAB201');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Alain', 'DIAB201');
```

```testcase:003-sample:sample:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Daniel', 'YFEV COUGH');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Daniel', 'YFEV COUGH');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Alice', 'DIAB1');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Alice', 'DIAB1');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Bob', 'SADIAB100');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Bob', 'SADIAB100');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Charlie', '');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Charlie', '');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'David', 'FEVER COLD DIAB101');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'David', 'FEVER COLD DIAB101');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Emma', 'FLU  DIAB150');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Emma', 'FLU  DIAB150');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'David', 'XDIAB1');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Henry', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Frank', 'DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Emma', 'DIAB200 FEVER');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Bob', 'DIAB101 FEVER');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Emma', 'DIAB101 DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'David', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('8', 'Grace', 'DIAB100');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'David', 'XDIAB1');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Henry', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Frank', 'DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Emma', 'DIAB200 FEVER');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Bob', 'DIAB101 FEVER');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Emma', 'DIAB101 DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'David', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (8, 'Grace', 'DIAB100');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Alice', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Alice', 'ASTHMA XDIAB1 ACNE');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Grace', 'COLD COUGH ACNE');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Grace', 'DIAB101 DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Charlie', 'ASTHMA DIAB200 MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Emma', 'ASTHMA DIAB101');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Emma', 'DIAB101 ACNE DIAB200');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('8', 'Alice', 'ACNE DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('9', 'Ivy', 'DIAB200');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Alice', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Alice', 'ASTHMA XDIAB1 ACNE');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Grace', 'COLD COUGH ACNE');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Grace', 'DIAB101 DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Charlie', 'ASTHMA DIAB200 MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Emma', 'ASTHMA DIAB101');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Emma', 'DIAB101 ACNE DIAB200');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (8, 'Alice', 'ACNE DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (9, 'Ivy', 'DIAB200');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Ivy', 'FEVER ACNE');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Jack', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Alice', 'DIAB100 COLD');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'David', 'ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Alice', 'MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Bob', 'COUGH COLD DIAB100');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Ivy', 'FEVER ACNE');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Jack', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Alice', 'DIAB100 COLD');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'David', 'ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Alice', 'MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Bob', 'COUGH COLD DIAB100');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Ivy', 'DIAB200 DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Henry', 'ACNE');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Ivy', 'DIAB200');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Charlie', 'COUGH ASTHMA FEVER');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Henry', 'DIAB200');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Ivy', 'DIAB200 DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Henry', 'ACNE');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Ivy', 'DIAB200');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Charlie', 'COUGH ASTHMA FEVER');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Henry', 'DIAB200');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Emma', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Henry', 'ASTHMA DIAB100 DIAB200');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Alice', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Ivy', 'COLD ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Emma', 'FEVER ACNE DIAB101');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Ivy', 'COLD');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Charlie', '');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Emma', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Henry', 'ASTHMA DIAB100 DIAB200');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Alice', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Ivy', 'COLD ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Emma', 'FEVER ACNE DIAB101');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Ivy', 'COLD');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Charlie', '');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'David', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Charlie', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Ivy', 'DIAB100 COLD');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Frank', 'COLD XDIAB1 FEVER');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Emma', 'DIAB101 MYOP ACNE');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'David', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Charlie', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Ivy', 'DIAB100 COLD');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Frank', 'COLD XDIAB1 FEVER');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Emma', 'DIAB101 MYOP ACNE');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Emma', 'XDIAB1 ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Emma', 'XDIAB1 DIAB200 DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'David', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Grace', 'XDIAB1 DIAB200');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Emma', 'ACNE');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Emma', 'DIAB101');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Bob', 'FEVER DIAB101 COUGH');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('8', 'Ivy', 'ACNE');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Emma', 'XDIAB1 ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Emma', 'XDIAB1 DIAB200 DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'David', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Grace', 'XDIAB1 DIAB200');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Emma', 'ACNE');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Emma', 'DIAB101');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Bob', 'FEVER DIAB101 COUGH');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (8, 'Ivy', 'ACNE');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Alice', 'DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Alice', 'COLD ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Grace', 'MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Grace', 'ACNE DIAB101 MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Bob', 'COUGH XDIAB1 COLD');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Jack', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Charlie', 'COUGH FEVER');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('8', 'Grace', 'ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('9', 'Ivy', '');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Alice', 'DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Alice', 'COLD ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Grace', 'MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Grace', 'ACNE DIAB101 MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Bob', 'COUGH XDIAB1 COLD');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Jack', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Charlie', 'COUGH FEVER');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (8, 'Grace', 'ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (9, 'Ivy', '');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Charlie', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Emma', 'COLD ASTHMA FEVER');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Alice', 'MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Charlie', 'MYOP');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Charlie', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Emma', 'COLD ASTHMA FEVER');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Alice', 'MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Charlie', 'MYOP');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Frank', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Ivy', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Charlie', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Frank', 'DIAB101 MYOP DIAB200');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'David', 'ACNE FEVER');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Frank', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Ivy', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Charlie', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Frank', 'DIAB101 MYOP DIAB200');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'David', 'ACNE FEVER');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Henry', 'MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Ivy', 'DIAB100 COLD MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Alice', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'David', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Charlie', 'ASTHMA FEVER XDIAB1');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Charlie', 'DIAB101 FEVER ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Frank', 'FEVER XDIAB1');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('8', 'Ivy', 'DIAB101 ACNE DIAB200');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('9', 'Henry', '');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Henry', 'MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Ivy', 'DIAB100 COLD MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Alice', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'David', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Charlie', 'ASTHMA FEVER XDIAB1');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Charlie', 'DIAB101 FEVER ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Frank', 'FEVER XDIAB1');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (8, 'Ivy', 'DIAB101 ACNE DIAB200');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (9, 'Henry', '');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'David', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Grace', 'XDIAB1 DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Bob', 'DIAB101');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Emma', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Grace', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Charlie', 'ACNE');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Henry', 'MYOP DIAB200 COLD');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'David', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Grace', 'XDIAB1 DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Bob', 'DIAB101');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Emma', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Grace', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Charlie', 'ACNE');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Henry', 'MYOP DIAB200 COLD');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Charlie', 'ACNE MYOP DIAB101');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Emma', 'COLD MYOP DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Ivy', 'DIAB100 COLD');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Bob', 'DIAB101 XDIAB1');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Ivy', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Charlie', 'ACNE XDIAB1');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Jack', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('8', 'Jack', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('9', 'Henry', 'DIAB200 DIAB101');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('10', 'Frank', 'XDIAB1');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Charlie', 'ACNE MYOP DIAB101');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Emma', 'COLD MYOP DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Ivy', 'DIAB100 COLD');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Bob', 'DIAB101 XDIAB1');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Ivy', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Charlie', 'ACNE XDIAB1');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Jack', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (8, 'Jack', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (9, 'Henry', 'DIAB200 DIAB101');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (10, 'Frank', 'XDIAB1');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Ivy', 'DIAB200 DIAB100 XDIAB1');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Henry', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Bob', 'COLD MYOP DIAB101');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Emma', 'FEVER ACNE COLD');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Charlie', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Alice', 'DIAB100 FEVER');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Ivy', 'DIAB200 DIAB100 XDIAB1');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Henry', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Bob', 'COLD MYOP DIAB101');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Emma', 'FEVER ACNE COLD');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Charlie', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Alice', 'DIAB100 FEVER');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Jack', 'COLD');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Emma', 'XDIAB1 ACNE COUGH');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Charlie', 'MYOP ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Frank', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('5', 'Henry', '');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('6', 'Bob', 'COLD MYOP');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('7', 'Jack', 'COUGH ACNE');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Jack', 'COLD');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Emma', 'XDIAB1 ACNE COUGH');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Charlie', 'MYOP ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Frank', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (5, 'Henry', '');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (6, 'Bob', 'COLD MYOP');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (7, 'Jack', 'COUGH ACNE');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('1', 'Ivy', 'DIAB101 ACNE FEVER');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('2', 'Grace', 'ASTHMA');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('3', 'Grace', 'FEVER DIAB200 DIAB100');

INSERT INTO Patients (patient_id, patient_name, conditions) VALUES ('4', 'Frank', 'COUGH ACNE');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (1, 'Ivy', 'DIAB101 ACNE FEVER');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (2, 'Grace', 'ASTHMA');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (3, 'Grace', 'FEVER DIAB200 DIAB100');

INSERT INTO [Patients] ([patient_id], [patient_name], [conditions]) VALUES (4, 'Frank', 'COUGH ACNE');
```
