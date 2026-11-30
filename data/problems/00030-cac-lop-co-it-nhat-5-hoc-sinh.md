---
title: "Các lớp có ít nhất 5 học sinh"
slug: "cac-lop-co-it-nhat-5-hoc-sinh"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Courses`

| Column Name | Type |
| :--- | :--- |
| student | varchar |
| class | varchar |

`(student, class)` là khóa chính (sự kết hợp giữa các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chỉ ra tên của một học sinh và lớp học mà học sinh đó đang theo học.

Viết truy vấn SQL để tìm tất cả các lớp học có **ít nhất 5 học sinh** theo học.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Courses`:

| student | class |
| :--- | :--- |
| A | Math |
| B | English |
| C | Math |
| D | Biology |
| E | Math |
| F | Computer |
| G | Math |
| H | Math |
| I | Math |

#### Kết quả đầu ra (Output):

| class |
| :--- |
| Math |

#### Giải thích:

- Lớp Math có 6 học sinh (A, C, E, G, H, I) >= 5, thỏa mãn điều kiện.
- Lớp English có 1 học sinh (B).
- Lớp Biology có 1 học sinh (D).
- Lớp Computer có 1 học sinh (F).
- Do đó chỉ có lớp Math được trả về.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT class
FROM Courses
GROUP BY class
HAVING COUNT(student) >= 5;
```

```sql:solution:mssql
SELECT [class]
FROM [Courses]
GROUP BY [class]
HAVING COUNT([student]) >= 5;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Courses (
    student VARCHAR(255),
    class VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Courses')
CREATE TABLE [Courses] (
    [student] VARCHAR(255),
    [class] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Courses (student, class) VALUES ('A', 'Math');
INSERT INTO Courses (student, class) VALUES ('B', 'English');
INSERT INTO Courses (student, class) VALUES ('C', 'Math');
INSERT INTO Courses (student, class) VALUES ('D', 'Biology');
INSERT INTO Courses (student, class) VALUES ('E', 'Math');
INSERT INTO Courses (student, class) VALUES ('F', 'Computer');
INSERT INTO Courses (student, class) VALUES ('G', 'Math');
INSERT INTO Courses (student, class) VALUES ('H', 'Math');
INSERT INTO Courses (student, class) VALUES ('I', 'Math');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('A', 'Math');
INSERT INTO [Courses] ([student], [class]) VALUES ('B', 'English');
INSERT INTO [Courses] ([student], [class]) VALUES ('C', 'Math');
INSERT INTO [Courses] ([student], [class]) VALUES ('D', 'Biology');
INSERT INTO [Courses] ([student], [class]) VALUES ('E', 'Math');
INSERT INTO [Courses] ([student], [class]) VALUES ('F', 'Computer');
INSERT INTO [Courses] ([student], [class]) VALUES ('G', 'Math');
INSERT INTO [Courses] ([student], [class]) VALUES ('H', 'Math');
INSERT INTO [Courses] ([student], [class]) VALUES ('I', 'Math');
```

```testcase:002-sample:sample:mysql
INSERT INTO Courses (student, class) VALUES ('S1', 'Physics');
INSERT INTO Courses (student, class) VALUES ('S2', 'Physics');
INSERT INTO Courses (student, class) VALUES ('S3', 'Physics');
INSERT INTO Courses (student, class) VALUES ('S4', 'Physics');
INSERT INTO Courses (student, class) VALUES ('S5', 'Physics');
INSERT INTO Courses (student, class) VALUES ('S6', 'Chemistry');
INSERT INTO Courses (student, class) VALUES ('S7', 'Chemistry');
INSERT INTO Courses (student, class) VALUES ('S8', 'Chemistry');
INSERT INTO Courses (student, class) VALUES ('S9', 'Chemistry');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('S1', 'Physics');
INSERT INTO [Courses] ([student], [class]) VALUES ('S2', 'Physics');
INSERT INTO [Courses] ([student], [class]) VALUES ('S3', 'Physics');
INSERT INTO [Courses] ([student], [class]) VALUES ('S4', 'Physics');
INSERT INTO [Courses] ([student], [class]) VALUES ('S5', 'Physics');
INSERT INTO [Courses] ([student], [class]) VALUES ('S6', 'Chemistry');
INSERT INTO [Courses] ([student], [class]) VALUES ('S7', 'Chemistry');
INSERT INTO [Courses] ([student], [class]) VALUES ('S8', 'Chemistry');
INSERT INTO [Courses] ([student], [class]) VALUES ('S9', 'Chemistry');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_23', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_24', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_25', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_26', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_27', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_28', 'Literature');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_23', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_24', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_25', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_26', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_27', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_28', 'Literature');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Art');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Art');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Music');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Music');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_23', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_24', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_25', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_26', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_27', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_28', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_29', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_30', 'Literature');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_23', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_24', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_25', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_26', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_27', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_28', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_29', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_30', 'Literature');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Geography');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Geography');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Music');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Music');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_23', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_24', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_25', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_26', 'Literature');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_23', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_24', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_25', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_26', 'Literature');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_23', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_24', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_25', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_26', 'Music');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_23', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_24', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_25', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_26', 'Music');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_23', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_24', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_25', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_26', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_27', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_28', 'Literature');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_23', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_24', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_25', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_26', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_27', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_28', 'Literature');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Art');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Art');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Music');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Music');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_23', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_24', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_25', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_26', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_27', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_28', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_29', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_30', 'Literature');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_23', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_24', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_25', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_26', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_27', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_28', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_29', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_30', 'Literature');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Geography');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Geography');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Music');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Music');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_16', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_17', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_18', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_19', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_20', 'Music');
INSERT INTO Courses (student, class) VALUES ('Student_21', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_22', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_23', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_24', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_25', 'Literature');
INSERT INTO Courses (student, class) VALUES ('Student_26', 'Literature');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_16', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_17', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_18', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_19', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_20', 'Music');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_21', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_22', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_23', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_24', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_25', 'Literature');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_26', 'Literature');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('Student_1', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_2', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_3', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_4', 'History');
INSERT INTO Courses (student, class) VALUES ('Student_5', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_6', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_7', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_8', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_9', 'Art');
INSERT INTO Courses (student, class) VALUES ('Student_10', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_11', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_12', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_13', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_14', 'Geography');
INSERT INTO Courses (student, class) VALUES ('Student_15', 'Geography');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_1', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_2', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_3', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_4', 'History');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_5', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_6', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_7', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_8', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_9', 'Art');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_10', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_11', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_12', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_13', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_14', 'Geography');
INSERT INTO [Courses] ([student], [class]) VALUES ('Student_15', 'Geography');
```
