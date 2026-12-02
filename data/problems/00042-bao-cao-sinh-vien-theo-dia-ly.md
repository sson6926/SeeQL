---
title: "Báo cáo sinh viên theo địa lý"
slug: "bao-cao-sinh-vien-theo-dia-ly"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["PIVOT", "WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Student`

| Column Name | Type |
| :--- | :--- |
| name | varchar |
| continent | varchar |

Bảng này có thể chứa các dòng trùng lặp. Mỗi dòng chứa thông tin về tên học sinh (`name`) và châu lục (`continent`) mà học sinh đó sinh sống.

Viết giải pháp SQL để xoay (pivot) bảng dữ liệu sao cho mỗi châu lục trở thành một cột tương ứng: `America`, `Asia`, `Europe`. Tên các học sinh dưới mỗi cột được sắp xếp theo thứ tự bảng chữ cái tăng dần.

Nếu một châu lục có ít học sinh hơn các châu lục khác, hãy điền giá trị `null` vào các vị trí còn thiếu.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Student`:

| name | continent |
| :--- | :--- |
| Jack | America |
| Pascal | Europe |
| Xi | Asia |
| Jane | America |

#### Kết quả đầu ra (Output):

| America | Asia | Europe |
| :--- | :--- | :--- |
| Jack | Xi | Pascal |
| Jane | null | null |

#### Giải thích:

- Châu lục `America` có 2 học sinh là Jack và Jane, sắp xếp theo thứ tự bảng chữ cái: Jack đứng trước Jane.
- Châu lục `Asia` chỉ có 1 học sinh là Xi.
- Châu lục `Europe` chỉ có 1 học sinh là Pascal.
- Vì `America` có 2 sinh viên trong khi `Asia` và `Europe` chỉ có 1 sinh viên, nên hàng thứ hai của cột `Asia` và `Europe` nhận giá trị `null`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        name,
        continent,
        ROW_NUMBER() OVER (PARTITION BY continent ORDER BY name) AS rk
    FROM Student
)
SELECT
    MAX(CASE WHEN continent = 'America' THEN name ELSE NULL END) AS America,
    MAX(CASE WHEN continent = 'Asia' THEN name ELSE NULL END) AS Asia,
    MAX(CASE WHEN continent = 'Europe' THEN name ELSE NULL END) AS Europe
FROM T
GROUP BY rk;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        name,
        continent,
        ROW_NUMBER() OVER (PARTITION BY continent ORDER BY name) AS rk
    FROM Student
)
SELECT
    MAX(CASE WHEN continent = 'America' THEN name ELSE NULL END) AS America,
    MAX(CASE WHEN continent = 'Asia' THEN name ELSE NULL END) AS Asia,
    MAX(CASE WHEN continent = 'Europe' THEN name ELSE NULL END) AS Europe
FROM T
GROUP BY rk;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Student (
    name VARCHAR(50),
    continent VARCHAR(7)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Student')
CREATE TABLE [Student] (
    [name] VARCHAR(50),
    [continent] VARCHAR(7)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Student (name, continent) VALUES ('Jack', 'America');
INSERT INTO Student (name, continent) VALUES ('Pascal', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Xi', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Jane', 'America');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Jack', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Pascal', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Xi', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Jane', 'America');
```

```testcase:002-sample:sample:mysql
INSERT INTO Student (name, continent) VALUES ('Alice', 'America');
INSERT INTO Student (name, continent) VALUES ('Bruce', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Charles', 'Europe');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Alice', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Bruce', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Charles', 'Europe');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Bob', 'America');
INSERT INTO Student (name, continent) VALUES ('Alice', 'America');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Bob', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Alice', 'America');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'America');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'America');
INSERT INTO Student (name, continent) VALUES ('Henry', 'America');
INSERT INTO Student (name, continent) VALUES ('Emma', 'America');
INSERT INTO Student (name, continent) VALUES ('David', 'America');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'America');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Chloe', 'America');
INSERT INTO Student (name, continent) VALUES ('Samuel', 'America');
INSERT INTO Student (name, continent) VALUES ('Noah', 'America');
INSERT INTO Student (name, continent) VALUES ('Beatrix', 'America');
INSERT INTO Student (name, continent) VALUES ('Alexander', 'America');
INSERT INTO Student (name, continent) VALUES ('Zack', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Grace', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Henry', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Victor', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'Europe');
INSERT INTO Student (name, continent) VALUES ('David', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Klara', 'Europe');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Chloe', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Samuel', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Noah', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Beatrix', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Alexander', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Victor', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Klara', 'Europe');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Henry', 'America');
INSERT INTO Student (name, continent) VALUES ('Olivia', 'America');
INSERT INTO Student (name, continent) VALUES ('Samuel', 'America');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'America');
INSERT INTO Student (name, continent) VALUES ('Alexander', 'America');
INSERT INTO Student (name, continent) VALUES ('Felix', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Noah', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Klara', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Wendy', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Emma', 'Europe');
INSERT INTO Student (name, continent) VALUES ('David', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Maya', 'Europe');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Olivia', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Samuel', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Alexander', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Felix', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Noah', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Klara', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'Europe');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Maya', 'America');
INSERT INTO Student (name, continent) VALUES ('David', 'America');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'America');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Tara', 'America');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'America');
INSERT INTO Student (name, continent) VALUES ('Beatrix', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Olivia', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Asia');
INSERT INTO Student (name, continent) VALUES ('David', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Maya', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Chloe', 'Asia');
INSERT INTO Student (name, continent) VALUES ('James', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Europe');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Tara', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Beatrix', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Olivia', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Chloe', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('James', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Europe');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Chloe', 'America');
INSERT INTO Student (name, continent) VALUES ('Beatrix', 'America');
INSERT INTO Student (name, continent) VALUES ('Wendy', 'America');
INSERT INTO Student (name, continent) VALUES ('Henry', 'America');
INSERT INTO Student (name, continent) VALUES ('James', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Zack', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Xavier', 'Europe');
INSERT INTO Student (name, continent) VALUES ('David', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Maya', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'Europe');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Chloe', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Beatrix', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('James', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Xavier', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'Europe');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Lucas', 'America');
INSERT INTO Student (name, continent) VALUES ('Felix', 'America');
INSERT INTO Student (name, continent) VALUES ('Zack', 'America');
INSERT INTO Student (name, continent) VALUES ('Xavier', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Grace', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Chloe', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Henry', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Victor', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Emma', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Klara', 'Europe');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Felix', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Xavier', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Chloe', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Victor', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Klara', 'Europe');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Wendy', 'America');
INSERT INTO Student (name, continent) VALUES ('Klara', 'America');
INSERT INTO Student (name, continent) VALUES ('Beatrix', 'America');
INSERT INTO Student (name, continent) VALUES ('Henry', 'America');
INSERT INTO Student (name, continent) VALUES ('Xavier', 'America');
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Maya', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Chloe', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Grace', 'Europe');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Klara', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Beatrix', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Xavier', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Chloe', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'Europe');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Grace', 'America');
INSERT INTO Student (name, continent) VALUES ('Victor', 'America');
INSERT INTO Student (name, continent) VALUES ('Peter', 'America');
INSERT INTO Student (name, continent) VALUES ('Maya', 'America');
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Olivia', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Emma', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Samuel', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Henry', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Europe');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Victor', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Olivia', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Samuel', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Europe');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'America');
INSERT INTO Student (name, continent) VALUES ('Samuel', 'America');
INSERT INTO Student (name, continent) VALUES ('Noah', 'America');
INSERT INTO Student (name, continent) VALUES ('Zack', 'America');
INSERT INTO Student (name, continent) VALUES ('Maya', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Henry', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Emma', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Peter', 'Europe');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Samuel', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Noah', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'Europe');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('David', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Emma', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Victor', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Felix', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Noah', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Tara', 'Asia');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Victor', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Felix', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Noah', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Tara', 'Asia');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Tara', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Olivia', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Alexander', 'Europe');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Tara', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Olivia', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Alexander', 'Europe');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Wendy', 'America');
INSERT INTO Student (name, continent) VALUES ('Rose', 'America');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'America');
INSERT INTO Student (name, continent) VALUES ('Victor', 'America');
INSERT INTO Student (name, continent) VALUES ('Klara', 'America');
INSERT INTO Student (name, continent) VALUES ('David', 'Asia');
INSERT INTO Student (name, continent) VALUES ('James', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Noah', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Felix', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Olivia', 'Asia');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Victor', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Klara', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('James', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Noah', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Felix', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Olivia', 'Asia');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Isabella', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Felix', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'Asia');
INSERT INTO Student (name, continent) VALUES ('David', 'Asia');
INSERT INTO Student (name, continent) VALUES ('James', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Wendy', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Grace', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Emma', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Europe');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Felix', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('James', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Europe');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Zack', 'America');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'America');
INSERT INTO Student (name, continent) VALUES ('Alexander', 'America');
INSERT INTO Student (name, continent) VALUES ('Tara', 'America');
INSERT INTO Student (name, continent) VALUES ('Klara', 'America');
INSERT INTO Student (name, continent) VALUES ('Peter', 'America');
INSERT INTO Student (name, continent) VALUES ('Xavier', 'Asia');
INSERT INTO Student (name, continent) VALUES ('David', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Europe');
INSERT INTO Student (name, continent) VALUES ('James', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Europe');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Alexander', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Tara', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Klara', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Xavier', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('James', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Europe');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Chloe', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Peter', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Zack', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Europe');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Chloe', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Europe');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Wendy', 'America');
INSERT INTO Student (name, continent) VALUES ('Peter', 'America');
INSERT INTO Student (name, continent) VALUES ('Rose', 'America');
INSERT INTO Student (name, continent) VALUES ('Felix', 'America');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'America');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'America');
INSERT INTO Student (name, continent) VALUES ('Noah', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Grace', 'Europe');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Felix', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Noah', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'Europe');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Xavier', 'America');
INSERT INTO Student (name, continent) VALUES ('Grace', 'America');
INSERT INTO Student (name, continent) VALUES ('Zack', 'America');
INSERT INTO Student (name, continent) VALUES ('James', 'America');
INSERT INTO Student (name, continent) VALUES ('Maya', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Olivia', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Samuel', 'Asia');
INSERT INTO Student (name, continent) VALUES ('David', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Peter', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Beatrix', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Felix', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Alexander', 'Europe');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Xavier', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('James', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Maya', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Olivia', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Samuel', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Beatrix', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Felix', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Alexander', 'Europe');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Samuel', 'America');
INSERT INTO Student (name, continent) VALUES ('Henry', 'America');
INSERT INTO Student (name, continent) VALUES ('Alexander', 'America');
INSERT INTO Student (name, continent) VALUES ('Chloe', 'America');
INSERT INTO Student (name, continent) VALUES ('Victor', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Beatrix', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Wendy', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Tara', 'Europe');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Samuel', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Alexander', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Chloe', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Victor', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Beatrix', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Tara', 'Europe');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Quentin', 'America');
INSERT INTO Student (name, continent) VALUES ('Henry', 'America');
INSERT INTO Student (name, continent) VALUES ('Isabella', 'America');
INSERT INTO Student (name, continent) VALUES ('Wendy', 'America');
INSERT INTO Student (name, continent) VALUES ('Peter', 'America');
INSERT INTO Student (name, continent) VALUES ('Grace', 'America');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Emma', 'Asia');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Isabella', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Emma', 'Asia');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Student (name, continent) VALUES ('Peter', 'America');
INSERT INTO Student (name, continent) VALUES ('Henry', 'America');
INSERT INTO Student (name, continent) VALUES ('Zack', 'America');
INSERT INTO Student (name, continent) VALUES ('Noah', 'America');
INSERT INTO Student (name, continent) VALUES ('Grace', 'America');
INSERT INTO Student (name, continent) VALUES ('David', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Tara', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Wendy', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Lucas', 'Asia');
INSERT INTO Student (name, continent) VALUES ('Rose', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Victor', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Yasmine', 'Europe');
INSERT INTO Student (name, continent) VALUES ('Quentin', 'Europe');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Student] ([name], [continent]) VALUES ('Peter', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Henry', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Zack', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Noah', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('Grace', 'America');
INSERT INTO [Student] ([name], [continent]) VALUES ('David', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Tara', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Wendy', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Lucas', 'Asia');
INSERT INTO [Student] ([name], [continent]) VALUES ('Rose', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Victor', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Yasmine', 'Europe');
INSERT INTO [Student] ([name], [continent]) VALUES ('Quentin', 'Europe');
```
