---
title: "Các lớp có ít nhất 5 học sinh"
slug: "cac-lop-co-it-nhat-5-hoc-sinh"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Group By"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Courses`

| Column Name | Type |
| :--- | :--- |
| student | varchar |
| class | varchar |

`(student, class)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này cho biết tên của một học sinh và lớp học mà học sinh đó đăng ký tham gia.

Viết giải pháp SQL để tìm tất cả các lớp học có **ít nhất 5 học sinh**.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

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

Lớp Math có 6 học sinh (lớn hơn hoặc bằng 5), do đó được đưa vào kết quả. Các lớp English, Biology, Computer chỉ có 1 học sinh nên không thỏa mãn điều kiện.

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

```testcase:002-hidden:hidden:mysql
INSERT INTO Courses (student, class) VALUES ('A', 'Math');
INSERT INTO Courses (student, class) VALUES ('B', 'English');
INSERT INTO Courses (student, class) VALUES ('C', 'Math');
INSERT INTO Courses (student, class) VALUES ('D', 'English');
INSERT INTO Courses (student, class) VALUES ('E', 'English');
INSERT INTO Courses (student, class) VALUES ('F', 'English');
INSERT INTO Courses (student, class) VALUES ('G', 'English');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Courses] ([student], [class]) VALUES ('A', 'Math');
INSERT INTO [Courses] ([student], [class]) VALUES ('B', 'English');
INSERT INTO [Courses] ([student], [class]) VALUES ('C', 'Math');
INSERT INTO [Courses] ([student], [class]) VALUES ('D', 'English');
INSERT INTO [Courses] ([student], [class]) VALUES ('E', 'English');
INSERT INTO [Courses] ([student], [class]) VALUES ('F', 'English');
INSERT INTO [Courses] ([student], [class]) VALUES ('G', 'English');
```
