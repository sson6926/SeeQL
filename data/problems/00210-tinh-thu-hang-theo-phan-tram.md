---
title: "Tính thứ hạng theo phần trăm"
slug: "tinh-thu-hang-theo-phan-tram"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Students`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| department_id | int |
| mark | int |

`student_id` là khóa chính (cột chứa các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về mã sinh viên `student_id`, mã khoa `department_id` và điểm số `mark` của sinh viên đó.

Viết một giải pháp SQL để tính thứ hạng theo tỷ lệ phần trăm (`percentage`) của mỗi sinh viên trong khoa của họ.  
Công thức tính tỷ lệ phần trăm như sau:

$$\text{percentage} = \frac{(\text{student\_rank\_in\_dept} - 1) \times 100}{\text{the\_number\_of\_students\_in\_dept} - 1}$$

Trong đó:
- `student_rank_in_dept` là thứ hạng của sinh viên trong khoa được xếp theo điểm số giảm dần (sử dụng hàm xếp hạng `RANK()` tiêu chuẩn, tức sinh viên có cùng điểm sẽ có cùng thứ hạng và tạo khoảng nhảy hạng cho sinh viên tiếp theo).
- `the_number_of_students_in_dept` là tổng số sinh viên trong khoa đó.
- Nếu một khoa chỉ có duy nhất **1 sinh viên**, tỷ lệ phần trăm của sinh viên đó mặc định là `0`.
- Giá trị `percentage` được làm tròn đến **2 chữ số thập phân**.

Trả về bảng kết quả gồm ba cột `student_id`, `department_id`, và `percentage` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Students`:

| student_id | department_id | mark |
| :--- | :--- | :--- |
| 2 | 2 | 650 |
| 8 | 2 | 650 |
| 7 | 1 | 270 |
| 1 | 1 | 375 |
| 3 | 1 | 530 |

#### Kết quả đầu ra (Output):

| student_id | department_id | percentage |
| :--- | :--- | :--- |
| 1 | 1 | 50.0 |
| 3 | 1 | 0.0 |
| 7 | 1 | 100.0 |
| 2 | 2 | 0.0 |
| 8 | 2 | 0.0 |

#### Giải thích:

- Khoa 1: Có tổng cộng 3 sinh viên.
  - Sinh viên 3: Điểm 530 -> Hạng 1 -> `(1 - 1) * 100 / (3 - 1) = 0.0`
  - Sinh viên 1: Điểm 375 -> Hạng 2 -> `(2 - 1) * 100 / (3 - 1) = 50.0`
  - Sinh viên 7: Điểm 270 -> Hạng 3 -> `(3 - 1) * 100 / (3 - 1) = 100.0`
- Khoa 2: Có 2 sinh viên.
  - Cả sinh viên 2 và 8 đều đạt 650 điểm -> Cùng xếp hạng 1.
  - Tỷ lệ phần trăm cho cả hai: `(1 - 1) * 100 / (2 - 1) = 0.0`

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Ranked AS (
    SELECT
        student_id,
        department_id,
        RANK() OVER (
            PARTITION BY department_id
            ORDER BY mark DESC
        ) AS rk,
        COUNT(student_id) OVER (
            PARTITION BY department_id
        ) AS cnt
    FROM Students
)
SELECT
    student_id,
    department_id,
    ROUND(
        IF(cnt = 1, 0, (rk - 1) * 100.0 / (cnt - 1)),
        2
    ) AS percentage
FROM Ranked;
```

```sql:solution:mssql
WITH Ranked AS (
    SELECT
        [student_id],
        [department_id],
        RANK() OVER (
            PARTITION BY [department_id]
            ORDER BY [mark] DESC
        ) AS rk,
        COUNT([student_id]) OVER (
            PARTITION BY [department_id]
        ) AS cnt
    FROM [Students]
)
SELECT
    [student_id],
    [department_id],
    ROUND(
        CASE WHEN cnt = 1 THEN 0.0 ELSE (rk - 1) * 100.0 / (cnt - 1) END,
        2
    ) AS percentage
FROM Ranked;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Students (
    student_id INT,
    department_id INT,
    mark INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Students')
CREATE TABLE [Students] (
    [student_id] INT,
    [department_id] INT,
    [mark] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES ('2', '2', '650');
INSERT INTO Students (student_id, department_id, mark) VALUES ('8', '2', '650');
INSERT INTO Students (student_id, department_id, mark) VALUES ('7', '1', '920');
INSERT INTO Students (student_id, department_id, mark) VALUES ('1', '1', '610');
INSERT INTO Students (student_id, department_id, mark) VALUES ('3', '1', '530');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('2', '2', '650');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('8', '2', '650');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('7', '1', '920');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('1', '1', '610');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('3', '1', '530');
```

```testcase:002-sample:sample:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES ('2', '2', '650');
INSERT INTO Students (student_id, department_id, mark) VALUES ('2', '2', '650');
INSERT INTO Students (student_id, department_id, mark) VALUES ('8', '2', '650');
INSERT INTO Students (student_id, department_id, mark) VALUES ('8', '2', '650');
INSERT INTO Students (student_id, department_id, mark) VALUES ('7', '1', '920');
INSERT INTO Students (student_id, department_id, mark) VALUES ('7', '1', '920');
INSERT INTO Students (student_id, department_id, mark) VALUES ('1', '1', '610');
INSERT INTO Students (student_id, department_id, mark) VALUES ('1', '1', '610');
INSERT INTO Students (student_id, department_id, mark) VALUES ('3', '1', '530');
INSERT INTO Students (student_id, department_id, mark) VALUES ('3', '1', '530');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('2', '2', '650');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('2', '2', '650');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('8', '2', '650');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('8', '2', '650');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('7', '1', '920');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('7', '1', '920');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('1', '1', '610');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('1', '1', '610');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('3', '1', '530');
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('3', '1', '530');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES ('2', '2', '650');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES ('2', '2', '650');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 10, 80);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 10, 80);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 100), (2, 1, 100), (3, 1, 100);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 100), (2, 1, 100), (3, 1, 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 50), (2, 1, 60), (3, 2, 70), (4, 2, 80);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 50), (2, 1, 60), (3, 2, 70), (4, 2, 80);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 3, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 3, 50);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 3, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 3, 50);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (7, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (8, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (9, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (10, 3, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (11, 3, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (12, 3, 50);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (7, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (8, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (9, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (10, 3, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (11, 3, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (12, 3, 50);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (7, 2, 67);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (7, 2, 67);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (7, 3, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (8, 3, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (9, 3, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (10, 3, 67);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (7, 3, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (8, 3, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (9, 3, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (10, 3, 67);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 1, 84);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 1, 84);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 2, 67);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 2, 67);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (7, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (8, 3, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (9, 3, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (10, 3, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (11, 3, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (12, 3, 50);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (7, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (8, 3, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (9, 3, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (10, 3, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (11, 3, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (12, 3, 50);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (7, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (8, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (9, 2, 50);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (7, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (8, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (9, 2, 50);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 3, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 3, 50);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 3, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 3, 50);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (7, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (8, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (9, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (10, 3, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (11, 3, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (12, 3, 50);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (7, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (8, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (9, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (10, 3, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (11, 3, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (12, 3, 50);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Students (student_id, department_id, mark) VALUES (1, 1, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (2, 1, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (3, 1, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (4, 2, 67);
INSERT INTO Students (student_id, department_id, mark) VALUES (5, 2, 84);
INSERT INTO Students (student_id, department_id, mark) VALUES (6, 2, 50);
INSERT INTO Students (student_id, department_id, mark) VALUES (7, 2, 67);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (1, 1, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (2, 1, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (3, 1, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (4, 2, 67);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (5, 2, 84);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (6, 2, 50);
INSERT INTO [Students] ([student_id], [department_id], [mark]) VALUES (7, 2, 67);
```

