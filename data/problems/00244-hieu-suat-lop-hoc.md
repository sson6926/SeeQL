---
title: "Hiệu suất lớp học"
slug: "hieu-suat-lop-hoc"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Scores`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |
| assignment1 | int |
| assignment2 | int |
| assignment3 | int |

`student_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã học sinh `student_id`, tên học sinh `student_name` và điểm số của 3 bài tập: `assignment1`, `assignment2`, `assignment3`.

Viết một giải pháp SQL để tính **chênh lệch** về **tổng điểm** (tổng của cả 3 bài tập) giữa học sinh có **tổng điểm cao nhất** và học sinh có **tổng điểm thấp nhất**.

Trả về bảng kết quả gồm cột `difference_in_score`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Scores`:

| student_id | student_name | assignment1 | assignment2 | assignment3 |
| :--- | :--- | :--- | :--- | :--- |
| 409 | Bria | 70 | 85 | 73 |
| 694 | Dinorah | 71 | 78 | 97 |
| 396 | Lisetta | 75 | 87 | 78 |
| 96 | Dannex | 63 | 76 | 40 |
| 801 | Valawn | 84 | 98 | 63 |

#### Kết quả đầu ra (Output):

| difference_in_score |
| :--- |
| 67 |

#### Giải thích:

- Tổng điểm của từng học sinh:
  - Dinorah: `71 + 78 + 97 = 246` (cao nhất).
  - Valawn: `84 + 98 + 63 = 245`.
  - Lisetta: `75 + 87 + 78 = 240`.
  - Bria: `70 + 85 + 73 = 228`.
  - Dannex: `63 + 76 + 40 = 179` (thấp nhất).
- Chênh lệch giữa tổng điểm cao nhất và thấp nhất là: `246 - 179 = 67`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    MAX(assignment1 + assignment2 + assignment3) - MIN(assignment1 + assignment2 + assignment3) AS difference_in_score
FROM Scores;
```

```sql:solution:mssql
SELECT
    MAX([assignment1] + [assignment2] + [assignment3]) - MIN([assignment1] + [assignment2] + [assignment3]) AS difference_in_score
FROM [Scores];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Scores (
    student_id INT,
    student_name VARCHAR(40),
    assignment1 INT,
    assignment2 INT,
    assignment3 INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Scores')
CREATE TABLE [Scores] (
    [student_id] INT,
    [student_name] VARCHAR(40),
    [assignment1] INT,
    [assignment2] INT,
    [assignment3] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (409, 'Bria', 70, 85, 73);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (694, 'Dinorah', 71, 78, 97);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (396, 'Lisetta', 75, 87, 78);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (96, 'Dannex', 63, 76, 40);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (801, 'Valawn', 84, 98, 63);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (409, 'Bria', 70, 85, 73);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (694, 'Dinorah', 71, 78, 97);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (396, 'Lisetta', 75, 87, 78);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (96, 'Dannex', 63, 76, 40);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (801, 'Valawn', 84, 98, 63);
```

```testcase:002-sample:sample:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'Alice', 10, 20, 30);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'Bob', 15, 25, 35);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'Alice', 10, 20, 30);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'Bob', 15, 25, 35);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'OnlyOne', 50, 50, 50);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'OnlyOne', 50, 50, 50);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'Tied1', 100, 100, 100);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'Tied2', 100, 100, 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'Tied1', 100, 100, 100);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'Tied2', 100, 100, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 56, 66, 76);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 26, 36, 46);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 86, 91, 96);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 56, 66, 76);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 26, 36, 46);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 86, 91, 96);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 57, 67, 77);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 27, 37, 47);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 87, 92, 97);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 57, 67, 77);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 27, 37, 47);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 87, 92, 97);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 58, 68, 78);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 28, 38, 48);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 88, 93, 98);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 58, 68, 78);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 28, 38, 48);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 88, 93, 98);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 59, 69, 79);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 29, 39, 49);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 89, 94, 99);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 59, 69, 79);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 29, 39, 49);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 89, 94, 99);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 60, 70, 80);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 30, 40, 50);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 90, 95, 100);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 60, 70, 80);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 30, 40, 50);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 90, 95, 100);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 61, 71, 81);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 31, 41, 51);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 91, 96, 101);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 61, 71, 81);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 31, 41, 51);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 91, 96, 101);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 62, 72, 82);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 32, 42, 52);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 92, 97, 102);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 62, 72, 82);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 32, 42, 52);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 92, 97, 102);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 63, 73, 83);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 33, 43, 53);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 93, 98, 103);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 63, 73, 83);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 33, 43, 53);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 93, 98, 103);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 64, 74, 84);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 34, 44, 54);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 94, 99, 104);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 64, 74, 84);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 34, 44, 54);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 94, 99, 104);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 65, 75, 85);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 35, 45, 55);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 95, 100, 105);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 65, 75, 85);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 35, 45, 55);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 95, 100, 105);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 66, 76, 86);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 36, 46, 56);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 96, 101, 106);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 66, 76, 86);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 36, 46, 56);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 96, 101, 106);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 67, 77, 87);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 37, 47, 57);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 97, 102, 107);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 67, 77, 87);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 37, 47, 57);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 97, 102, 107);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 68, 78, 88);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 38, 48, 58);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 98, 103, 108);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 68, 78, 88);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 38, 48, 58);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 98, 103, 108);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 69, 79, 89);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 39, 49, 59);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 99, 104, 109);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 69, 79, 89);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 39, 49, 59);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 99, 104, 109);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 70, 80, 90);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 40, 50, 60);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 100, 105, 110);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 70, 80, 90);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 40, 50, 60);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 100, 105, 110);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 71, 81, 91);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 41, 51, 61);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 101, 106, 111);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 71, 81, 91);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 41, 51, 61);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 101, 106, 111);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 72, 82, 92);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 42, 52, 62);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 102, 107, 112);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 72, 82, 92);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 42, 52, 62);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 102, 107, 112);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 73, 83, 93);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 43, 53, 63);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 103, 108, 113);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 73, 83, 93);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 43, 53, 63);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 103, 108, 113);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 74, 84, 94);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 44, 54, 64);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 104, 109, 114);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 74, 84, 94);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 44, 54, 64);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 104, 109, 114);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (1, 'S1', 75, 85, 95);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (2, 'S2', 45, 55, 65);
INSERT INTO Scores (student_id, student_name, assignment1, assignment2, assignment3) VALUES (3, 'S3', 105, 110, 115);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (1, 'S1', 75, 85, 95);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (2, 'S2', 45, 55, 65);
INSERT INTO [Scores] ([student_id], [student_name], [assignment1], [assignment2], [assignment3]) VALUES (3, 'S3', 105, 110, 115);
```
