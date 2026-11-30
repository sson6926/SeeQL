---
title: "Số lượng môn học duy nhất mỗi giáo viên giảng dạy"
slug: "so-luong-mon-hoc-duy-nhat-moi-giao-vien-giang-day"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Teacher`

| Column Name | Type |
| :--- | :--- |
| teacher_id | int |
| subject_id | int |
| dept_id | int |

`(subject_id, dept_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng cho biết giáo viên `teacher_id` giảng dạy môn học `subject_id` tại khoa `dept_id`.  
Một giáo viên có thể dạy cùng một môn học tại nhiều khoa khác nhau.

Viết một giải pháp SQL để tính số lượng môn học duy nhất mà mỗi giáo viên tham gia giảng dạy trong trường đại học.

Trả về bảng kết quả gồm hai cột `teacher_id` và `cnt` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Teacher`:

| teacher_id | subject_id | dept_id |
| :--- | :--- | :--- |
| 1 | 2 | 3 |
| 1 | 2 | 4 |
| 1 | 3 | 3 |
| 2 | 1 | 1 |
| 2 | 2 | 1 |
| 2 | 3 | 1 |
| 2 | 4 | 1 |

#### Kết quả đầu ra (Output):

| teacher_id | cnt |
| :--- | :--- |
| 1 | 2 |
| 2 | 4 |

#### Giải thích:

- Giáo viên 1: Dạy môn 2 (tại khoa 3 và khoa 4) và dạy môn 3 (tại khoa 3). Tổng cộng dạy 2 môn học duy nhất (`cnt = 2`).
- Giáo viên 2: Dạy các môn 1, 2, 3, 4 (đều tại khoa 1). Tổng cộng dạy 4 môn học duy nhất (`cnt = 4`).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    teacher_id,
    COUNT(DISTINCT subject_id) AS cnt
FROM Teacher
GROUP BY teacher_id;
```

```sql:solution:mssql
SELECT
    [teacher_id],
    COUNT(DISTINCT [subject_id]) AS cnt
FROM [Teacher]
GROUP BY [teacher_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Teacher (
    teacher_id INT,
    subject_id INT,
    dept_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Teacher')
CREATE TABLE [Teacher] (
    [teacher_id] INT,
    [subject_id] INT,
    [dept_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '2', '3');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '2', '4');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '3', '3');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '1', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '2', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '3', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '4', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '2', '3');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '2', '4');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '3', '3');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '1', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '2', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '3', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '4', '1');
```

```testcase:002-sample:sample:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '2', '3');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '2', '3');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '2', '4');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '2', '4');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '3', '3');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '3', '3');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '1', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '1', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '2', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '2', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '3', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '3', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '4', '1');
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('2', '4', '1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '2', '3');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '2', '3');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '2', '4');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '2', '4');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '3', '3');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '3', '3');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '1', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '1', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '2', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '2', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '3', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '3', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '4', '1');
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('2', '4', '1');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES ('1', '2', '3');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES ('1', '2', '3');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 10, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 10, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 10, 1), (1, 10, 2), (1, 10, 3);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 10, 1), (1, 10, 2), (1, 10, 3);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 4, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 4, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 4, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 4, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (3, 4, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 4, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (4, 4, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (3, 4, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 4, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (4, 4, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 3, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 1, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 2, 2);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 1);
INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 3, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (1, 3, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 1, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 2, 2);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 1);
INSERT INTO [Teacher] ([teacher_id], [subject_id], [dept_id]) VALUES (2, 3, 2);
```

