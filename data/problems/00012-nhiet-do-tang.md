---
title: "Nhiệt độ tăng"
slug: "nhiet-do-tang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Weather`

| Column Name | Type |
| :--- | :--- |
| id | int |
| recordDate | date |
| temperature | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Không có ngày trùng lặp trong bảng.  
Mỗi dòng chứa thông tin về nhiệt độ vào một ngày cụ thể.

Viết câu lệnh SQL để tìm tất cả `id` của những ngày có nhiệt độ cao hơn so với ngày hôm trước (ngày liền trước đó, tức chênh lệch đúng 1 ngày).

Trả về bảng kết quả gồm cột `id` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Weather`:

| id | recordDate | temperature |
| :--- | :--- | :--- |
| 1 | 2015-01-01 | 10 |
| 2 | 2015-01-02 | 25 |
| 3 | 2015-01-03 | 20 |
| 4 | 2015-01-04 | 30 |

#### Kết quả đầu ra (Output):

| id |
| :--- |
| 2 |
| 4 |

#### Giải thích:

- Ngày 2015-01-02 có nhiệt độ là 25, cao hơn ngày hôm trước (2015-01-01) có nhiệt độ là 10 -> chọn `id = 2`.
- Ngày 2015-01-03 có nhiệt độ là 20, thấp hơn ngày hôm trước (25).
- Ngày 2015-01-04 có nhiệt độ là 30, cao hơn ngày hôm trước (2015-01-03) có nhiệt độ là 20 -> chọn `id = 4`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT w1.id
FROM Weather w1
JOIN Weather w2 ON DATEDIFF(w1.recordDate, w2.recordDate) = 1
WHERE w1.temperature > w2.temperature;
```

```sql:solution:mssql
SELECT w1.[id]
FROM [Weather] w1
JOIN [Weather] w2 ON DATEDIFF(day, w2.[recordDate], w1.[recordDate]) = 1
WHERE w1.[temperature] > w2.[temperature];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Weather (id INT, recordDate DATE, temperature INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Weather')
CREATE TABLE [Weather] (
    [id] INT,
    [recordDate] DATE,
    [temperature] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2015-01-01', 10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2015-01-02', 25);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2015-01-03', 20);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2015-01-04', 30);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2015-01-01', 10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2015-01-02', 25);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2015-01-03', 20);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2015-01-04', 30);
```

```testcase:002-sample:sample:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2015-01-01', 30);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2015-01-02', 20);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2015-01-03', 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2015-01-01', 30);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2015-01-02', 20);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2015-01-03', 10);
```

```testcase:003-sample:sample:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2015-01-01', 10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2015-01-02', 20);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2015-01-03', 30);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2015-01-01', 10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2015-01-02', 20);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2015-01-03', 30);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2020-05-01', 15);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2020-05-01', 15);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2020-01-01', 10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2020-01-03', 25);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2020-01-01', 10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2020-01-03', 25);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2020-01-31', 10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2020-02-01', 15);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2020-01-31', 10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2020-02-01', 15);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2020-02-28', 10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2020-02-29', 15);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2020-03-01', 20);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2020-02-28', 10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2020-02-29', 15);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2020-03-01', 20);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2020-12-31', 5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-01', 8);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2020-12-31', 5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-01', 8);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2019-01-01', -10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2019-01-02', -5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2019-01-03', -6);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2019-01-01', -10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2019-01-02', -5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2019-01-03', -6);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-09', -12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-10', 15);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-01-11', 39);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-01-12', -12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-01-14', 39);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-01-15', 23);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-01-16', 40);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-01-17', -8);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-01-21', 0);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-01-22', -13);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-01-23', 11);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-01-24', 21);
INSERT INTO Weather (id, recordDate, temperature) VALUES (13, '2021-01-25', 1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (14, '2021-01-26', 30);
INSERT INTO Weather (id, recordDate, temperature) VALUES (15, '2021-01-27', 1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (16, '2021-01-28', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (17, '2021-01-29', 14);
INSERT INTO Weather (id, recordDate, temperature) VALUES (18, '2021-01-30', 33);
INSERT INTO Weather (id, recordDate, temperature) VALUES (19, '2021-02-01', 14);
INSERT INTO Weather (id, recordDate, temperature) VALUES (20, '2021-02-02', 21);
INSERT INTO Weather (id, recordDate, temperature) VALUES (21, '2021-02-04', 19);
INSERT INTO Weather (id, recordDate, temperature) VALUES (22, '2021-02-05', 1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (23, '2021-02-06', 7);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-09', -12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-10', 15);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-01-11', 39);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-01-12', -12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-01-14', 39);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-01-15', 23);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-01-16', 40);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-01-17', -8);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-01-21', 0);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-01-22', -13);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-01-23', 11);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-01-24', 21);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (13, '2021-01-25', 1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (14, '2021-01-26', 30);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (15, '2021-01-27', 1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (16, '2021-01-28', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (17, '2021-01-29', 14);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (18, '2021-01-30', 33);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (19, '2021-02-01', 14);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (20, '2021-02-02', 21);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (21, '2021-02-04', 19);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (22, '2021-02-05', 1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (23, '2021-02-06', 7);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-02-02', -5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-02-03', 19);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-02-04', 24);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-02-08', 18);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-02-09', 37);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-02-10', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-02-11', -7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-02-12', -9);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-02-02', -5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-02-03', 19);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-02-04', 24);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-02-08', 18);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-02-09', 37);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-02-10', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-02-11', -7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-02-12', -9);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-21', 23);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-22', 6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-01-23', 25);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-01-27', 16);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-01-28', 39);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-01-29', 25);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-01-30', 2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-01-31', 6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-02-01', 25);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-02-03', 32);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-02-04', 30);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-02-05', -15);
INSERT INTO Weather (id, recordDate, temperature) VALUES (13, '2021-02-06', 29);
INSERT INTO Weather (id, recordDate, temperature) VALUES (14, '2021-02-10', -13);
INSERT INTO Weather (id, recordDate, temperature) VALUES (15, '2021-02-14', 20);
INSERT INTO Weather (id, recordDate, temperature) VALUES (16, '2021-02-15', -7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (17, '2021-02-16', 8);
INSERT INTO Weather (id, recordDate, temperature) VALUES (18, '2021-02-18', 7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (19, '2021-02-19', 0);
INSERT INTO Weather (id, recordDate, temperature) VALUES (20, '2021-02-20', 7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (21, '2021-02-21', 40);
INSERT INTO Weather (id, recordDate, temperature) VALUES (22, '2021-02-22', 24);
INSERT INTO Weather (id, recordDate, temperature) VALUES (23, '2021-02-23', 0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-21', 23);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-22', 6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-01-23', 25);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-01-27', 16);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-01-28', 39);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-01-29', 25);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-01-30', 2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-01-31', 6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-02-01', 25);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-02-03', 32);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-02-04', 30);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-02-05', -15);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (13, '2021-02-06', 29);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (14, '2021-02-10', -13);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (15, '2021-02-14', 20);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (16, '2021-02-15', -7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (17, '2021-02-16', 8);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (18, '2021-02-18', 7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (19, '2021-02-19', 0);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (20, '2021-02-20', 7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (21, '2021-02-21', 40);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (22, '2021-02-22', 24);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (23, '2021-02-23', 0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-25', -4);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-26', 6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-01-27', 11);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-01-31', 36);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-02-01', -5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-02-02', -9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-02-03', -13);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-02-05', -3);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-02-08', 7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-02-09', 35);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-02-11', -14);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-25', -4);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-26', 6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-01-27', 11);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-01-31', 36);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-02-01', -5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-02-02', -9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-02-03', -13);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-02-05', -3);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-02-08', 7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-02-09', 35);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-02-11', -14);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-02-22', 40);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-02-23', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-02-24', 26);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-02-25', 28);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-03-01', 6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-03-03', 1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-03-04', 1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-03-05', 23);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-03-06', 31);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-03-07', 12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-03-08', 17);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-03-09', 21);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-02-22', 40);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-02-23', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-02-24', 26);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-02-25', 28);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-03-01', 6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-03-03', 1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-03-04', 1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-03-05', 23);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-03-06', 31);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-03-07', 12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-03-08', 17);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-03-09', 21);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-02-03', 12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-02-04', 36);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-02-05', 31);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-02-09', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-02-10', 12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-02-11', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-02-15', 5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-02-16', -8);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-02-17', 4);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-02-18', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-02-19', 10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-02-20', 20);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-02-03', 12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-02-04', 36);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-02-05', 31);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-02-09', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-02-10', 12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-02-11', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-02-15', 5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-02-16', -8);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-02-17', 4);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-02-18', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-02-19', 10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-02-20', 20);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-26', 9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-27', -4);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-01-28', 4);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-01-29', 38);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-01-30', 3);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-01-31', 35);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-02-01', 26);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-02-02', 13);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-02-03', -2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-02-04', 35);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-26', 9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-27', -4);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-01-28', 4);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-01-29', 38);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-01-30', 3);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-01-31', 35);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-02-01', 26);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-02-02', 13);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-02-03', -2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-02-04', 35);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-03-27', 17);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-03-28', 24);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-03-29', 37);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-03-31', 28);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-04-01', 36);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-04-02', -14);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-04-03', 15);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-04-04', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-04-05', 11);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-04-09', -3);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-04-10', 9);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-03-27', 17);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-03-28', 24);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-03-29', 37);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-03-31', 28);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-04-01', 36);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-04-02', -14);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-04-03', 15);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-04-04', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-04-05', 11);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-04-09', -3);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-04-10', 9);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-02-22', 26);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-02-23', 33);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-02-25', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-02-26', -4);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-03-02', 18);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-03-03', 20);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-03-04', 39);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-03-05', -7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-03-09', 18);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-03-13', 5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-03-16', 24);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-03-20', 12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (13, '2021-03-24', 13);
INSERT INTO Weather (id, recordDate, temperature) VALUES (14, '2021-03-28', 40);
INSERT INTO Weather (id, recordDate, temperature) VALUES (15, '2021-03-29', 1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (16, '2021-03-30', 38);
INSERT INTO Weather (id, recordDate, temperature) VALUES (17, '2021-03-31', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (18, '2021-04-01', 16);
INSERT INTO Weather (id, recordDate, temperature) VALUES (19, '2021-04-02', 2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (20, '2021-04-03', 30);
INSERT INTO Weather (id, recordDate, temperature) VALUES (21, '2021-04-04', 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-02-22', 26);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-02-23', 33);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-02-25', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-02-26', -4);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-03-02', 18);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-03-03', 20);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-03-04', 39);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-03-05', -7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-03-09', 18);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-03-13', 5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-03-16', 24);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-03-20', 12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (13, '2021-03-24', 13);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (14, '2021-03-28', 40);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (15, '2021-03-29', 1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (16, '2021-03-30', 38);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (17, '2021-03-31', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (18, '2021-04-01', 16);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (19, '2021-04-02', 2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (20, '2021-04-03', 30);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (21, '2021-04-04', 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-02-12', -7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-02-13', 9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-02-14', 30);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-02-15', 11);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-02-16', 19);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-02-17', -12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-02-18', 11);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-02-19', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-02-20', 29);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-02-21', 33);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-02-22', 15);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-02-23', 7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (13, '2021-02-24', 9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (14, '2021-02-27', 19);
INSERT INTO Weather (id, recordDate, temperature) VALUES (15, '2021-02-28', 19);
INSERT INTO Weather (id, recordDate, temperature) VALUES (16, '2021-03-01', -1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-02-12', -7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-02-13', 9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-02-14', 30);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-02-15', 11);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-02-16', 19);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-02-17', -12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-02-18', 11);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-02-19', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-02-20', 29);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-02-21', 33);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-02-22', 15);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-02-23', 7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (13, '2021-02-24', 9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (14, '2021-02-27', 19);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (15, '2021-02-28', 19);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (16, '2021-03-01', -1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-30', 16);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-31', 6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-02-01', 36);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-02-02', -5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-02-04', 24);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-02-05', 10);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-02-06', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-02-07', 26);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-02-08', 40);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-02-09', -12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-02-10', 5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-02-11', 5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (13, '2021-02-12', 9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (14, '2021-02-13', 38);
INSERT INTO Weather (id, recordDate, temperature) VALUES (15, '2021-02-14', 38);
INSERT INTO Weather (id, recordDate, temperature) VALUES (16, '2021-02-15', -14);
INSERT INTO Weather (id, recordDate, temperature) VALUES (17, '2021-02-16', -12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (18, '2021-02-19', -1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (19, '2021-02-20', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (20, '2021-02-22', 33);
INSERT INTO Weather (id, recordDate, temperature) VALUES (21, '2021-02-23', 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-30', 16);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-31', 6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-02-01', 36);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-02-02', -5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-02-04', 24);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-02-05', 10);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-02-06', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-02-07', 26);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-02-08', 40);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-02-09', -12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-02-10', 5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-02-11', 5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (13, '2021-02-12', 9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (14, '2021-02-13', 38);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (15, '2021-02-14', 38);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (16, '2021-02-15', -14);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (17, '2021-02-16', -12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (18, '2021-02-19', -1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (19, '2021-02-20', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (20, '2021-02-22', 33);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (21, '2021-02-23', 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-04', 0);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-05', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-01-06', -2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-01-07', 1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-01-08', -5);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-01-09', 32);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-01-10', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-01-13', -9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-01-14', 4);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-01-15', 9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-01-16', 30);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-01-17', 22);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-04', 0);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-05', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-01-06', -2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-01-07', 1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-01-08', -5);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-01-09', 32);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-01-10', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-01-13', -9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-01-14', 4);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-01-15', 9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-01-16', 30);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-01-17', 22);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-15', 4);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-19', 36);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-01-20', 21);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-01-21', 7);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-01-22', 27);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-01-23', 17);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-01-24', -15);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-01-27', -9);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-01-28', 8);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-01-29', 38);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-01-30', -6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-01-31', 31);
INSERT INTO Weather (id, recordDate, temperature) VALUES (13, '2021-02-01', 26);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-15', 4);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-19', 36);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-01-20', 21);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-01-21', 7);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-01-22', 27);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-01-23', 17);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-01-24', -15);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-01-27', -9);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-01-28', 8);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-01-29', 38);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-01-30', -6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-01-31', 31);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (13, '2021-02-01', 26);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-03-24', 34);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-03-25', 12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-03-29', 2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-03-30', 0);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-04-01', 2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-04-03', 33);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-04-04', 24);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-04-05', 6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-04-06', 39);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-04-07', 16);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-04-08', 36);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-04-09', 2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (13, '2021-04-13', 2);
INSERT INTO Weather (id, recordDate, temperature) VALUES (14, '2021-04-14', 18);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-03-24', 34);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-03-25', 12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-03-29', 2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-03-30', 0);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-04-01', 2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-04-03', 33);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-04-04', 24);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-04-05', 6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-04-06', 39);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-04-07', 16);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-04-08', 36);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-04-09', 2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (13, '2021-04-13', 2);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (14, '2021-04-14', 18);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Weather (id, recordDate, temperature) VALUES (1, '2021-01-12', 11);
INSERT INTO Weather (id, recordDate, temperature) VALUES (2, '2021-01-13', 33);
INSERT INTO Weather (id, recordDate, temperature) VALUES (3, '2021-01-14', 15);
INSERT INTO Weather (id, recordDate, temperature) VALUES (4, '2021-01-15', 16);
INSERT INTO Weather (id, recordDate, temperature) VALUES (5, '2021-01-16', -14);
INSERT INTO Weather (id, recordDate, temperature) VALUES (6, '2021-01-17', -1);
INSERT INTO Weather (id, recordDate, temperature) VALUES (7, '2021-01-18', 0);
INSERT INTO Weather (id, recordDate, temperature) VALUES (8, '2021-01-19', 22);
INSERT INTO Weather (id, recordDate, temperature) VALUES (9, '2021-01-20', 20);
INSERT INTO Weather (id, recordDate, temperature) VALUES (10, '2021-01-21', 12);
INSERT INTO Weather (id, recordDate, temperature) VALUES (11, '2021-01-25', 6);
INSERT INTO Weather (id, recordDate, temperature) VALUES (12, '2021-01-26', 14);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (1, '2021-01-12', 11);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (2, '2021-01-13', 33);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (3, '2021-01-14', 15);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (4, '2021-01-15', 16);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (5, '2021-01-16', -14);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (6, '2021-01-17', -1);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (7, '2021-01-18', 0);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (8, '2021-01-19', 22);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (9, '2021-01-20', 20);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (10, '2021-01-21', 12);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (11, '2021-01-25', 6);
INSERT INTO [Weather] ([id], [recordDate], [temperature]) VALUES (12, '2021-01-26', 14);
```
