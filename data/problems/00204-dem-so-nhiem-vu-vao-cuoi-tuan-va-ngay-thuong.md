---
title: "Đếm số nhiệm vụ vào cuối tuần và ngày thường"
slug: "dem-so-nhiem-vu-vao-cuoi-tuan-va-ngay-thuong"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Tasks`

| Column Name | Type |
| :--- | :--- |
| task_id | int |
| assignee_id | int |
| submit_date | date |

`task_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về mã nhiệm vụ `task_id`, mã người thực hiện `assignee_id` và ngày nộp nhiệm vụ `submit_date`.

Viết một giải pháp SQL để báo cáo:
- Số lượng nhiệm vụ được nộp vào các ngày **cuối tuần** (Thứ Bảy, Chủ Nhật) đặt tên là `weekend_cnt`.
- Số lượng nhiệm vụ được nộp vào các ngày **trong tuần** (Thứ Hai đến Thứ Sáu) đặt tên là `working_cnt`.

Trả về bảng kết quả gồm hai cột `weekend_cnt` và `working_cnt`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tasks`:

| task_id | assignee_id | submit_date |
| :--- | :--- | :--- |
| 1 | 1 | 2022-06-13 |
| 2 | 6 | 2022-06-14 |
| 3 | 6 | 2022-06-15 |
| 4 | 3 | 2022-06-18 |
| 5 | 5 | 2022-06-19 |
| 6 | 7 | 2022-06-19 |

#### Kết quả đầu ra (Output):

| weekend_cnt | working_cnt |
| :--- | :--- |
| 3 | 3 |

#### Giải thích:

- Ngày 2022-06-13 là Thứ Hai (ngày làm việc).
- Ngày 2022-06-14 là Thứ Ba (ngày làm việc).
- Ngày 2022-06-15 là Thứ Tư (ngày làm việc).
- Ngày 2022-06-18 là Thứ Bảy (cuối tuần).
- Ngày 2022-06-19 là Chủ Nhật (cuối tuần, 2 nhiệm vụ 5 và 6).
- Tổng cộng có 3 nhiệm vụ vào ngày cuối tuần và 3 nhiệm vụ vào ngày làm việc.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    COALESCE(SUM(CASE WHEN WEEKDAY(submit_date) IN (5, 6) THEN 1 ELSE 0 END), 0) AS weekend_cnt,
    COALESCE(SUM(CASE WHEN WEEKDAY(submit_date) NOT IN (5, 6) THEN 1 ELSE 0 END), 0) AS working_cnt
FROM Tasks;
```

```sql:solution:mssql
SELECT
    COALESCE(SUM(CASE WHEN (DATEPART(dw, [submit_date]) + @@DATEFIRST + 5) % 7 IN (5, 6) THEN 1 ELSE 0 END), 0) AS weekend_cnt,
    COALESCE(SUM(CASE WHEN (DATEPART(dw, [submit_date]) + @@DATEFIRST + 5) % 7 NOT IN (5, 6) THEN 1 ELSE 0 END), 0) AS working_cnt
FROM [Tasks];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tasks (
    task_id INT,
    assignee_id INT,
    submit_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tasks')
CREATE TABLE [Tasks] (
    [task_id] INT,
    [assignee_id] INT,
    [submit_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('1', '1', '2022-06-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('2', '6', '2022-06-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('3', '6', '2022-06-15');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('4', '3', '2022-06-18');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('5', '5', '2022-06-19');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('6', '7', '2022-06-19');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('1', '1', '2022-06-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('2', '6', '2022-06-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('3', '6', '2022-06-15');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('4', '3', '2022-06-18');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('5', '5', '2022-06-19');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('6', '7', '2022-06-19');
```

```testcase:002-sample:sample:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('1', '1', '2022-06-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('1', '1', '2022-06-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('2', '6', '2022-06-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('2', '6', '2022-06-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('3', '6', '2022-06-15');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('3', '6', '2022-06-15');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('4', '3', '2022-06-18');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('4', '3', '2022-06-18');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('5', '5', '2022-06-19');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('5', '5', '2022-06-19');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('6', '7', '2022-06-19');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('6', '7', '2022-06-19');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('1', '1', '2022-06-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('1', '1', '2022-06-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('2', '6', '2022-06-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('2', '6', '2022-06-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('3', '6', '2022-06-15');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('3', '6', '2022-06-15');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('4', '3', '2022-06-18');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('4', '3', '2022-06-18');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('5', '5', '2022-06-19');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('5', '5', '2022-06-19');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('6', '7', '2022-06-19');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('6', '7', '2022-06-19');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES ('1', '1', '2022-06-13');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES ('1', '1', '2022-06-13');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 10, '2023-01-02');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 10, '2023-01-02');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 10, '2023-01-07');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 20, '2023-01-08');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 10, '2023-01-07');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 20, '2023-01-08');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 1, '2023-01-02');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 1, '2023-01-03');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 1, '2023-01-04');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 1, '2023-01-05');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 1, '2023-01-06');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (7, 1, '2023-01-07');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (8, 1, '2023-01-08');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 1, '2023-01-02');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 1, '2023-01-03');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 1, '2023-01-04');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 1, '2023-01-05');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 1, '2023-01-06');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (7, 1, '2023-01-07');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (8, 1, '2023-01-08');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-21');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-24');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-21');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-24');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-22');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-25');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-28');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-22');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-25');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-28');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-23');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-26');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-29');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-12');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-23');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-26');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-29');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-12');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-24');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-27');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-10');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-16');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-24');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-27');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-10');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-16');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-25');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-28');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-11');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-17');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-20');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-25');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-28');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-11');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-17');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-20');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-26');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-29');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-12');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-15');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-18');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-21');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (7, 14, '2022-05-24');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-26');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-29');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-12');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-15');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-18');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-21');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (7, 14, '2022-05-24');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-27');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-10');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-16');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-19');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-22');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (7, 14, '2022-05-25');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (8, 16, '2022-05-28');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-27');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-10');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-16');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-19');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-22');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (7, 14, '2022-05-25');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (8, 16, '2022-05-28');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-28');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-11');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-17');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-20');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-23');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (7, 14, '2022-05-26');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (8, 16, '2022-05-29');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (9, 18, '2022-05-12');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-28');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-11');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-17');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-20');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-23');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (7, 14, '2022-05-26');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (8, 16, '2022-05-29');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (9, 18, '2022-05-12');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-29');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-12');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-29');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-12');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-10');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-16');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-10');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-16');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-11');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-17');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-20');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-11');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-17');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-20');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-12');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-15');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-18');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-21');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-24');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-12');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-15');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-18');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-21');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-24');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-16');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-19');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-22');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-25');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-28');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-16');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-19');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-22');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-25');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-28');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-17');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-20');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-23');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-26');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-29');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (7, 14, '2022-05-12');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-17');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-20');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-23');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-26');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-29');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (7, 14, '2022-05-12');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-15');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-18');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-21');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-24');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-27');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-10');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (7, 14, '2022-05-13');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (8, 16, '2022-05-16');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-15');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-18');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-21');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-24');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-27');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-10');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (7, 14, '2022-05-13');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (8, 16, '2022-05-16');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-16');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-19');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-22');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (4, 8, '2022-05-25');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (5, 10, '2022-05-28');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (6, 12, '2022-05-11');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (7, 14, '2022-05-14');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (8, 16, '2022-05-17');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (9, 18, '2022-05-20');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-16');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-19');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-22');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (4, 8, '2022-05-25');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (5, 10, '2022-05-28');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (6, 12, '2022-05-11');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (7, 14, '2022-05-14');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (8, 16, '2022-05-17');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (9, 18, '2022-05-20');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-17');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-20');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-17');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-20');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (1, 2, '2022-05-18');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (2, 4, '2022-05-21');
INSERT INTO Tasks (task_id, assignee_id, submit_date) VALUES (3, 6, '2022-05-24');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (1, 2, '2022-05-18');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (2, 4, '2022-05-21');
INSERT INTO [Tasks] ([task_id], [assignee_id], [submit_date]) VALUES (3, 6, '2022-05-24');
```

