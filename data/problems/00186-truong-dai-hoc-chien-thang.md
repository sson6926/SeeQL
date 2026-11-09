---
title: "Trường đại học chiến thắng"
slug: "truong-dai-hoc-chien-thang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CASE WHEN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `NewYork`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| score | int |

`student_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã sinh viên và điểm thi (`score`) của một sinh viên thuộc trường Đại học New York.

Bảng: `California`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| score | int |

`student_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã sinh viên và điểm thi (`score`) của một sinh viên thuộc trường Đại học California.

Cuộc thi giữa hai trường Đại học New York và California diễn ra. Một sinh viên được coi là **sinh viên xuất sắc** nếu đạt điểm từ 90 trở lên (`score >= 90`).  
Trường nào có số lượng sinh viên xuất sắc nhiều hơn sẽ là trường chiến thắng:
- Nếu trường Đại học New York có nhiều sinh viên xuất sắc hơn: trả về `'New York University'`.
- Nếu trường Đại học California có nhiều sinh viên xuất sắc hơn: trả về `'California University'`.
- Nếu cả hai trường có số lượng sinh viên xuất sắc bằng nhau: trả về `'No Winner'`.

Viết một giải pháp SQL để xác định người chiến thắng của cuộc thi.

Trả về bảng kết quả với cột `winner`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `NewYork`:

| student_id | score |
| :--- | :--- |
| 1 | 90 |
| 2 | 87 |

Bảng `California`:

| student_id | score |
| :--- | :--- |
| 2 | 89 |
| 3 | 88 |

#### Kết quả đầu ra (Output):

| winner |
| :--- |
| New York University |

#### Giải thích:

- Trường New York có 1 sinh viên xuất sắc (student_id = 1 với điểm 90).
- Trường California không có sinh viên nào đạt điểm >= 90.
- Do đó, Đại học New York là trường chiến thắng.

---

### Ví dụ minh họa 2 (Example 2)

#### Dữ liệu đầu vào (Input):

Bảng `NewYork`:

| student_id | score |
| :--- | :--- |
| 1 | 90 |

Bảng `California`:

| student_id | score |
| :--- | :--- |
| 2 | 99 |

#### Kết quả đầu ra (Output):

| winner |
| :--- |
| No Winner |

#### Giải thích:

Cả hai trường đều có đúng 1 sinh viên xuất sắc, do đó không có trường chiến thắng ('No Winner').

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    CASE
        WHEN ny.cnt > ca.cnt THEN 'New York University'
        WHEN ca.cnt > ny.cnt THEN 'California University'
        ELSE 'No Winner'
    END AS winner
FROM
    (SELECT COUNT(*) AS cnt FROM NewYork WHERE score >= 90) ny,
    (SELECT COUNT(*) AS cnt FROM California WHERE score >= 90) ca;
```

```sql:solution:mssql
SELECT
    CASE
        WHEN ny.cnt > ca.cnt THEN 'New York University'
        WHEN ca.cnt > ny.cnt THEN 'California University'
        ELSE 'No Winner'
    END AS winner
FROM
    (SELECT COUNT(*) AS cnt FROM [NewYork] WHERE [score] >= 90) ny,
    (SELECT COUNT(*) AS cnt FROM [California] WHERE [score] >= 90) ca;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS NewYork (
    student_id INT,
    score INT
);

CREATE TABLE IF NOT EXISTS California (
    student_id INT,
    score INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'NewYork')
CREATE TABLE [NewYork] (
    [student_id] INT,
    [score] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'California')
CREATE TABLE [California] (
    [student_id] INT,
    [score] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 90);
INSERT INTO NewYork (student_id, score) VALUES (2, 87);
INSERT INTO California (student_id, score) VALUES (2, 89);
INSERT INTO California (student_id, score) VALUES (3, 88);
```

```testcase:001-sample:sample:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 87);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 89);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 88);
```

```testcase:002-sample:sample:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 90);
INSERT INTO California (student_id, score) VALUES (2, 99);
```

```testcase:002-sample:sample:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 99);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 85);
INSERT INTO California (student_id, score) VALUES (1, 95);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 85);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 95);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 90);
INSERT INTO NewYork (student_id, score) VALUES (2, 91);
INSERT INTO California (student_id, score) VALUES (1, 90);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 91);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 90);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 89);
INSERT INTO California (student_id, score) VALUES (1, 90);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 89);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 90);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 50);
INSERT INTO NewYork (student_id, score) VALUES (2, 60);
INSERT INTO California (student_id, score) VALUES (1, 70);
INSERT INTO California (student_id, score) VALUES (2, 80);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 50);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 60);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 70);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 80);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 100);
INSERT INTO California (student_id, score) VALUES (1, 100);
INSERT INTO California (student_id, score) VALUES (2, 100);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 100);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 100);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 100);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 95);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 95);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO California (student_id, score) VALUES (1, 95);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [California] ([student_id], [score]) VALUES (1, 95);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 90);
INSERT INTO NewYork (student_id, score) VALUES (2, 92);
INSERT INTO NewYork (student_id, score) VALUES (3, 94);
INSERT INTO NewYork (student_id, score) VALUES (4, 96);
INSERT INTO NewYork (student_id, score) VALUES (5, 98);
INSERT INTO California (student_id, score) VALUES (1, 91);
INSERT INTO California (student_id, score) VALUES (2, 93);
INSERT INTO California (student_id, score) VALUES (3, 95);
INSERT INTO California (student_id, score) VALUES (4, 97);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 92);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (3, 94);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (4, 96);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (5, 98);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 91);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 93);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 95);
INSERT INTO [California] ([student_id], [score]) VALUES (4, 97);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 91);
INSERT INTO NewYork (student_id, score) VALUES (2, 93);
INSERT INTO NewYork (student_id, score) VALUES (3, 95);
INSERT INTO NewYork (student_id, score) VALUES (4, 97);
INSERT INTO California (student_id, score) VALUES (1, 90);
INSERT INTO California (student_id, score) VALUES (2, 92);
INSERT INTO California (student_id, score) VALUES (3, 94);
INSERT INTO California (student_id, score) VALUES (4, 96);
INSERT INTO California (student_id, score) VALUES (5, 98);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 91);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 93);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (3, 95);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (4, 97);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 92);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 94);
INSERT INTO [California] ([student_id], [score]) VALUES (4, 96);
INSERT INTO [California] ([student_id], [score]) VALUES (5, 98);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 90);
INSERT INTO NewYork (student_id, score) VALUES (2, 90);
INSERT INTO NewYork (student_id, score) VALUES (3, 90);
INSERT INTO California (student_id, score) VALUES (1, 95);
INSERT INTO California (student_id, score) VALUES (2, 95);
INSERT INTO California (student_id, score) VALUES (3, 95);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 90);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (3, 90);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 95);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 95);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 95);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 10);
INSERT INTO NewYork (student_id, score) VALUES (2, 20);
INSERT INTO NewYork (student_id, score) VALUES (3, 30);
INSERT INTO NewYork (student_id, score) VALUES (4, 95);
INSERT INTO California (student_id, score) VALUES (1, 89);
INSERT INTO California (student_id, score) VALUES (2, 89);
INSERT INTO California (student_id, score) VALUES (3, 89);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 10);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 20);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (3, 30);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (4, 95);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 89);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 89);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 89);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (999999, 92);
INSERT INTO California (student_id, score) VALUES (888888, 88);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (999999, 92);
INSERT INTO [California] ([student_id], [score]) VALUES (888888, 88);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 0);
INSERT INTO California (student_id, score) VALUES (1, 0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 0);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 89);
INSERT INTO NewYork (student_id, score) VALUES (2, 89);
INSERT INTO California (student_id, score) VALUES (1, 89);
INSERT INTO California (student_id, score) VALUES (2, 89);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 89);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 89);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 89);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 89);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (10, 90);
INSERT INTO California (student_id, score) VALUES (20, 91);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (10, 90);
INSERT INTO [California] ([student_id], [score]) VALUES (20, 91);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 91);
INSERT INTO NewYork (student_id, score) VALUES (2, 92);
INSERT INTO NewYork (student_id, score) VALUES (3, 80);
INSERT INTO NewYork (student_id, score) VALUES (4, 85);
INSERT INTO California (student_id, score) VALUES (1, 91);
INSERT INTO California (student_id, score) VALUES (2, 80);
INSERT INTO California (student_id, score) VALUES (3, 70);
INSERT INTO California (student_id, score) VALUES (4, 60);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 91);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 92);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (3, 80);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (4, 85);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 91);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 80);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 70);
INSERT INTO [California] ([student_id], [score]) VALUES (4, 60);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 90);
INSERT INTO NewYork (student_id, score) VALUES (2, 90);
INSERT INTO California (student_id, score) VALUES (1, 99);
INSERT INTO California (student_id, score) VALUES (2, 99);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 90);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 99);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 99);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 80);
INSERT INTO California (student_id, score) VALUES (1, 90);
INSERT INTO California (student_id, score) VALUES (2, 91);
INSERT INTO California (student_id, score) VALUES (3, 92);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 80);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 91);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 92);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 90);
INSERT INTO NewYork (student_id, score) VALUES (2, 91);
INSERT INTO NewYork (student_id, score) VALUES (3, 92);
INSERT INTO California (student_id, score) VALUES (1, 80);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 90);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 91);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (3, 92);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 80);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 40);
INSERT INTO California (student_id, score) VALUES (1, 45);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 40);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 45);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (100, 90);
INSERT INTO California (student_id, score) VALUES (200, 89);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (100, 90);
INSERT INTO [California] ([student_id], [score]) VALUES (200, 89);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO NewYork (student_id, score) VALUES (1, 99);
INSERT INTO NewYork (student_id, score) VALUES (2, 88);
INSERT INTO NewYork (student_id, score) VALUES (3, 91);
INSERT INTO California (student_id, score) VALUES (1, 92);
INSERT INTO California (student_id, score) VALUES (2, 93);
INSERT INTO California (student_id, score) VALUES (3, 89);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [NewYork] ([student_id], [score]) VALUES (1, 99);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (2, 88);
INSERT INTO [NewYork] ([student_id], [score]) VALUES (3, 91);
INSERT INTO [California] ([student_id], [score]) VALUES (1, 92);
INSERT INTO [California] ([student_id], [score]) VALUES (2, 93);
INSERT INTO [California] ([student_id], [score]) VALUES (3, 89);
```
