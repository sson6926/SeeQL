---
title: "Ghép tên và nghề nghiệp"
slug: "ghep-ten-va-nghe-nghiep"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Person`

| Column Name | Type |
| :--- | :--- |
| person_id | int |
| name | varchar |
| profession | enum / varchar |

`person_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về mã định danh `person_id`, tên `name` và nghề nghiệp `profession` của một người.  
Cột `profession` chỉ nhận một trong các giá trị: `'Doctor'`, `'Singer'`, `'Actor'`, `'Player'`, `'Engineer'`, hoặc `'Lawyer'`.

Viết một giải pháp SQL để ghép tên mỗi người với chữ cái đầu tiên của nghề nghiệp của họ đặt trong dấu ngoặc đơn (ví dụ: một người tên là Alice có nghề nghiệp là Doctor sẽ được hiển thị là `"Alice(D)"`).

Bảng kết quả gồm hai cột:
- `person_id`: Giữ nguyên mã người.
- `name`: Chuỗi ghép giữa tên và chữ cái đầu nghề nghiệp.

Sắp xếp bảng kết quả theo `person_id` giảm dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Person`:

| person_id | name | profession |
| :--- | :--- | :--- |
| 1 | Alex | Singer |
| 3 | Alice | Actor |
| 2 | Bob | Player |
| 4 | Mesut | Engineer |
| 5 | Tyson | Lawyer |
| 6 | Meir | Doctor |

#### Kết quả đầu ra (Output):

| person_id | name |
| :--- | :--- |
| 6 | Meir(D) |
| 5 | Tyson(L) |
| 4 | Mesut(E) |
| 3 | Alice(A) |
| 2 | Bob(P) |
| 1 | Alex(S) |

#### Giải thích:

- Mỗi người được ghép chữ cái đầu của nghề nghiệp:
  - Meir (Doctor) -> `Meir(D)`
  - Tyson (Lawyer) -> `Tyson(L)`
  - Mesut (Engineer) -> `Mesut(E)`
  - Alice (Actor) -> `Alice(A)`
  - Bob (Player) -> `Bob(P)`
  - Alex (Singer) -> `Alex(S)`
- Kết quả được sắp xếp theo `person_id` giảm dần từ 6 xuống 1.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    person_id,
    CONCAT(name, '(', LEFT(profession, 1), ')') AS name
FROM Person
ORDER BY person_id DESC;
```

```sql:solution:mssql
SELECT
    [person_id],
    CONCAT([name], '(', LEFT([profession], 1), ')') AS name
FROM [Person]
ORDER BY [person_id] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Person (
    person_id INT,
    name VARCHAR(30),
    profession ENUM('Doctor', 'Singer', 'Actor', 'Player', 'Engineer', 'Lawyer')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Person')
CREATE TABLE [Person] (
    [person_id] INT,
    [name] VARCHAR(30),
    [profession] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Person (person_id, name, profession) VALUES ('1', 'Alex', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES ('3', 'Alice', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES ('2', 'Bob', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES ('4', 'Messi', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES ('6', 'Tyson', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES ('5', 'Meir', 'Lawyer');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('1', 'Alex', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('3', 'Alice', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('2', 'Bob', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('4', 'Messi', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('6', 'Tyson', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('5', 'Meir', 'Lawyer');
```

```testcase:002-sample:sample:mysql
INSERT INTO Person (person_id, name, profession) VALUES ('1', 'Alex', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES ('1', 'Alex', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES ('3', 'Alice', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES ('3', 'Alice', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES ('2', 'Bob', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES ('2', 'Bob', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES ('4', 'Messi', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES ('4', 'Messi', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES ('6', 'Tyson', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES ('6', 'Tyson', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES ('5', 'Meir', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES ('5', 'Meir', 'Lawyer');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('1', 'Alex', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('1', 'Alex', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('3', 'Alice', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('3', 'Alice', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('2', 'Bob', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('2', 'Bob', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('4', 'Messi', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('4', 'Messi', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('6', 'Tyson', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('6', 'Tyson', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('5', 'Meir', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('5', 'Meir', 'Lawyer');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES ('1', 'Alex', 'Singer');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES ('1', 'Alex', 'Singer');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (1, 'Alice', 'Doctor');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (1, 'Alice', 'Doctor');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (1, 'Bob', 'Player'), (2, 'Charlie', 'Singer');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (1, 'Bob', 'Player'), (2, 'Charlie', 'Singer');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Engineer');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Engineer');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Doctor');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Doctor');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Actor');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Actor');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (60, 'James', 'Engineer');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (60, 'James', 'Engineer');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (60, 'James', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (70, 'Isabella', 'Doctor');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (60, 'James', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (70, 'Isabella', 'Doctor');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Actor');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Actor');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Engineer');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Engineer');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Doctor');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Doctor');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Actor');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Actor');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (60, 'James', 'Engineer');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (60, 'James', 'Engineer');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (60, 'James', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (70, 'Isabella', 'Doctor');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (60, 'James', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (70, 'Isabella', 'Doctor');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Actor');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Actor');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Engineer');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Engineer');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Doctor');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Doctor');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Actor');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Actor');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (60, 'James', 'Engineer');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (60, 'James', 'Engineer');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Doctor');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (40, 'William', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (50, 'Ava', 'Engineer');
INSERT INTO Person (person_id, name, profession) VALUES (60, 'James', 'Lawyer');
INSERT INTO Person (person_id, name, profession) VALUES (70, 'Isabella', 'Doctor');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Doctor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (40, 'William', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (50, 'Ava', 'Engineer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (60, 'James', 'Lawyer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (70, 'Isabella', 'Doctor');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Singer');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Actor');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Singer');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Actor');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Person (person_id, name, profession) VALUES (10, 'Emma', 'Actor');
INSERT INTO Person (person_id, name, profession) VALUES (20, 'Oliver', 'Player');
INSERT INTO Person (person_id, name, profession) VALUES (30, 'Sophia', 'Engineer');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (10, 'Emma', 'Actor');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (20, 'Oliver', 'Player');
INSERT INTO [Person] ([person_id], [name], [profession]) VALUES (30, 'Sophia', 'Engineer');
```

