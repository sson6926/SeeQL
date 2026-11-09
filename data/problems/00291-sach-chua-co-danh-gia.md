---
title: "Sách chưa có đánh giá"
slug: "sach-chua-co-danh-gia"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["BASIC", "WHERE", "NULL HANDLING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `books`

| Column Name | Type |
| :--- | :--- |
| book_id | int |
| title | varchar |
| author | varchar |
| published_year | int |
| rating | decimal |

`book_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một cuốn sách bao gồm mã sách `book_id`, tựa sách `title`, tác giả `author`, năm xuất bản `published_year`, và điểm đánh giá `rating`.  
Cột `rating` có thể nhận giá trị `NULL`, thể hiện rằng cuốn sách đó chưa nhận được bất kỳ đánh giá nào.

Viết một giải pháp SQL để tìm tất cả các cuốn sách **chưa có đánh giá** (tức là có điểm đánh giá `rating` là `NULL`).

Trả về bảng kết quả gồm các cột `book_id`, `title`, `author`, và `published_year` sắp xếp theo `book_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `books`:

| book_id | title | author | published_year | rating |
| :--- | :--- | :--- | :--- | :--- |
| 1 | The Great Gatsby | F. Scott Fitzgerald | 1925 | 4.5 |
| 2 | To Kill a Mockingbird | Harper Lee | 1960 | NULL |
| 3 | 1984 | George Orwell | 1949 | 4.8 |
| 4 | Pride and Prejudice | Jane Austen | 1813 | NULL |
| 5 | The Catcher in the Rye | J.D. Salinger | 1951 | 4.0 |

#### Kết quả đầu ra (Output):

| book_id | title | author | published_year |
| :--- | :--- | :--- | :--- |
| 2 | To Kill a Mockingbird | Harper Lee | 1960 |
| 4 | Pride and Prejudice | Jane Austen | 1813 |

#### Giải thích:
- Cuốn sách có `book_id = 2` ("To Kill a Mockingbird") và `book_id = 4` ("Pride and Prejudice") có điểm đánh giá `rating` là `NULL`.
- Các cuốn sách còn lại đều đã có điểm đánh giá cụ thể (4.5, 4.8, 4.0).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    book_id,
    title,
    author,
    published_year
FROM books
WHERE rating IS NULL
ORDER BY book_id ASC;
```

```sql:solution:mssql
SELECT
    [book_id],
    [title],
    [author],
    [published_year]
FROM [books]
WHERE [rating] IS NULL
ORDER BY [book_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS books (
    book_id INT,
    title VARCHAR(255),
    author VARCHAR(100),
    published_year INT,
    rating DECIMAL(3,1)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'books')
CREATE TABLE [books] (
    [book_id] INT,
    [title] VARCHAR(255),
    [author] VARCHAR(100),
    [published_year] INT,
    [rating] DECIMAL(3,1)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'The Great Gatsby', 'F. Scott Fitzgerald', 1925, 4.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'To Kill a Mockingbird', 'Harper Lee', 1960, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, '1984', 'George Orwell', 1949, 4.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Pride and Prejudice', 'Jane Austen', 1813, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'The Catcher in the Rye', 'J.D. Salinger', 1951, 4.0);
```

```testcase:001-sample:sample:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'The Great Gatsby', 'F. Scott Fitzgerald', 1925, 4.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'To Kill a Mockingbird', 'Harper Lee', 1960, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, '1984', 'George Orwell', 1949, 4.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Pride and Prejudice', 'Jane Austen', 1813, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'The Catcher in the Rye', 'J.D. Salinger', 1951, 4.0);
```

```testcase:002-sample:sample:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (10, 'Book Without Rating', 'Unknown', 2020, NULL);
```

```testcase:002-sample:sample:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (10, 'Book Without Rating', 'Unknown', 2020, NULL);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Rated Book', 'Author A', 2021, 5.0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Rated Book', 'Author A', 2021, 5.0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'B1', 'A1', 2000, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'B2', 'A2', 2001, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'B3', 'A3', 2002, NULL);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'B1', 'A1', 2000, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'B2', 'A2', 2001, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'B3', 'A3', 2002, NULL);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'B1', 'A1', 2000, 1.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'B2', 'A2', 2001, 2.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'B3', 'A3', 2002, 5.0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'B1', 'A1', 2000, 1.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'B2', 'A2', 2001, 2.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'B3', 'A3', 2002, 5.0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Zero Rated', 'Author Z', 2010, 0.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Null Rated', 'Author N', 2011, NULL);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Zero Rated', 'Author Z', 2010, 0.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Null Rated', 'Author N', 2011, NULL);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (999999, 'Far Future', 'SciFi Author', 3000, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (100000, 'Past History', 'Hist Author', 1500, 4.2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (999999, 'Far Future', 'SciFi Author', 3000, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (100000, 'Past History', 'Hist Author', 1500, 4.2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (50, 'Z Book', 'Author Z', 2015, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (20, 'A Book', 'Author A', 2016, NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (50, 'Z Book', 'Author Z', 2015, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (20, 'A Book', 'Author A', 2016, NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Alice in Wonderland', 'Lewis Carroll', 1865, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Hitchhiker Guide', 'Douglas Adams', 1979, 4.9);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Alice in Wonderland', 'Lewis Carroll', 1865, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Hitchhiker Guide', 'Douglas Adams', 1979, 4.9);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Book 1', 'Author 1', 1910, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Book 2', 'Author 2', 1920, 3.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Book 3', 'Author 3', 1930, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Book 4', 'Author 4', 1940, 5.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'Book 5', 'Author 5', 1950, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (6, 'Book 6', 'Author 6', 1960, 2.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (7, 'Book 7', 'Author 7', 1970, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (8, 'Book 8', 'Author 8', 1980, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (9, 'Book 9', 'Author 9', 1990, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (10, 'Book 10', 'Author 10', 2000, 1.0);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Book 1', 'Author 1', 1910, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Book 2', 'Author 2', 1920, 3.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Book 3', 'Author 3', 1930, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Book 4', 'Author 4', 1940, 5.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'Book 5', 'Author 5', 1950, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (6, 'Book 6', 'Author 6', 1960, 2.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (7, 'Book 7', 'Author 7', 1970, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (8, 'Book 8', 'Author 8', 1980, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (9, 'Book 9', 'Author 9', 1990, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (10, 'Book 10', 'Author 10', 2000, 1.0);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Book 1', 'Stephen King', 1980, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Book 2', 'Stephen King', 1982, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Book 3', 'Stephen King', 1986, NULL);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Book 1', 'Stephen King', 1980, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Book 2', 'Stephen King', 1982, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Book 3', 'Stephen King', 1986, NULL);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Ancient Manuscript', 'Anonymous', 500, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Modern Paper', 'Modern Author', 2024, 3.5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Ancient Manuscript', 'Anonymous', 500, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Modern Paper', 'Modern Author', 2024, 3.5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Yes', 'A', 2020, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'No', 'B', 2020, NULL);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Yes', 'A', 2020, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'No', 'B', 2020, NULL);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Perfect', 'P', 2021, 5.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Pending', 'P', 2022, NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Perfect', 'P', 2021, 5.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Pending', 'P', 2022, NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Title 1', 'Author', 2000, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Title 2', 'Author', 2000, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Title 3', 'Author', 2000, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Title 4', 'Author', 2000, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'Title 5', 'Author', 2000, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (6, 'Title 6', 'Author', 2000, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (7, 'Title 7', 'Author', 2000, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (8, 'Title 8', 'Author', 2000, 4.0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Title 1', 'Author', 2000, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Title 2', 'Author', 2000, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Title 3', 'Author', 2000, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Title 4', 'Author', 2000, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'Title 5', 'Author', 2000, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (6, 'Title 6', 'Author', 2000, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (7, 'Title 7', 'Author', 2000, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (8, 'Title 8', 'Author', 2000, 4.0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Catch-22', 'Joseph Heller', 1961, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Fahrenheit 451', 'Ray Bradbury', 1953, 4.6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Catch-22', 'Joseph Heller', 1961, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Fahrenheit 451', 'Ray Bradbury', 1953, 4.6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Forthcoming 2030', 'Future Writer', 2030, NULL);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Forthcoming 2030', 'Future Writer', 2030, NULL);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Novel 1', 'Writer 1', 1981, 1.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Novel 2', 'Writer 2', 1982, 2.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Novel 3', 'Writer 0', 1983, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Novel 4', 'Writer 1', 1984, 4.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'Novel 5', 'Writer 2', 1985, 0.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (6, 'Novel 6', 'Writer 0', 1986, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (7, 'Novel 7', 'Writer 1', 1987, 2.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (8, 'Novel 8', 'Writer 2', 1988, 3.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (9, 'Novel 9', 'Writer 0', 1989, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (10, 'Novel 10', 'Writer 1', 1990, 0.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (11, 'Novel 11', 'Writer 2', 1991, 1.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (12, 'Novel 12', 'Writer 0', 1992, NULL);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Novel 1', 'Writer 1', 1981, 1.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Novel 2', 'Writer 2', 1982, 2.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Novel 3', 'Writer 0', 1983, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Novel 4', 'Writer 1', 1984, 4.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'Novel 5', 'Writer 2', 1985, 0.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (6, 'Novel 6', 'Writer 0', 1986, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (7, 'Novel 7', 'Writer 1', 1987, 2.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (8, 'Novel 8', 'Writer 2', 1988, 3.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (9, 'Novel 9', 'Writer 0', 1989, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (10, 'Novel 10', 'Writer 1', 1990, 0.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (11, 'Novel 11', 'Writer 2', 1991, 1.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (12, 'Novel 12', 'Writer 0', 1992, NULL);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Awful', 'Bad Writer', 2019, 0.1);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Unrated', 'New Writer', 2020, NULL);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Awful', 'Bad Writer', 2019, 0.1);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Unrated', 'New Writer', 2020, NULL);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Unreviewed Volume 1', 'Author', 2023, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Unreviewed Volume 2', 'Author', 2023, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Unreviewed Volume 3', 'Author', 2023, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Unreviewed Volume 4', 'Author', 2023, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'Unreviewed Volume 5', 'Author', 2023, NULL);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Unreviewed Volume 1', 'Author', 2023, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Unreviewed Volume 2', 'Author', 2023, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Unreviewed Volume 3', 'Author', 2023, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Unreviewed Volume 4', 'Author', 2023, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'Unreviewed Volume 5', 'Author', 2023, NULL);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'The Extraordinary Life and Times of an Unremarkable Clerk in Victorian London', 'Long Winded', 1890, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Short', 'Brief', 1990, 4.0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'The Extraordinary Life and Times of an Unremarkable Clerk in Victorian London', 'Long Winded', 1890, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Short', 'Brief', 1990, 4.0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'First', 'A', 2000, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Two', 'B', 2001, 3.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Three', 'C', 2002, 3.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Four', 'D', 2003, 4.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'Five', 'E', 2004, 4.5);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (6, 'Six', 'F', 2005, 5.0);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (7, 'Last', 'G', 2006, NULL);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'First', 'A', 2000, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Two', 'B', 2001, 3.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Three', 'C', 2002, 3.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Four', 'D', 2003, 4.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'Five', 'E', 2004, 4.5);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (6, 'Six', 'F', 2005, 5.0);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (7, 'Last', 'G', 2006, NULL);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Book 01', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Book 02', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Book 03', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Book 04', 'Auth', 2010, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'Book 05', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (6, 'Book 06', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (7, 'Book 07', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (8, 'Book 08', 'Auth', 2010, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (9, 'Book 09', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (10, 'Book 10', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (11, 'Book 11', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (12, 'Book 12', 'Auth', 2010, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (13, 'Book 13', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (14, 'Book 14', 'Auth', 2010, 4.2);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (15, 'Book 15', 'Auth', 2010, 4.2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Book 01', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Book 02', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Book 03', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Book 04', 'Auth', 2010, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'Book 05', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (6, 'Book 06', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (7, 'Book 07', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (8, 'Book 08', 'Auth', 2010, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (9, 'Book 09', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (10, 'Book 10', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (11, 'Book 11', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (12, 'Book 12', 'Auth', 2010, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (13, 'Book 13', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (14, 'Book 14', 'Auth', 2010, 4.2);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (15, 'Book 15', 'Auth', 2010, 4.2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (1, 'Tome 1', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (2, 'Tome 2', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (3, 'Tome 3', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (4, 'Tome 4', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (5, 'Tome 5', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (6, 'Tome 6', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (7, 'Tome 7', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (8, 'Tome 8', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (9, 'Tome 9', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (10, 'Tome 10', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (11, 'Tome 11', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (12, 'Tome 12', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (13, 'Tome 13', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (14, 'Tome 14', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (15, 'Tome 15', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (16, 'Tome 16', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (17, 'Tome 17', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (18, 'Tome 18', 'Scholar', 1900+i, 3.8);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (19, 'Tome 19', 'Scholar', 1900+i, NULL);
INSERT INTO books (book_id, title, author, published_year, rating) VALUES (20, 'Tome 20', 'Scholar', 1900+i, 3.8);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (1, 'Tome 1', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (2, 'Tome 2', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (3, 'Tome 3', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (4, 'Tome 4', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (5, 'Tome 5', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (6, 'Tome 6', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (7, 'Tome 7', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (8, 'Tome 8', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (9, 'Tome 9', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (10, 'Tome 10', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (11, 'Tome 11', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (12, 'Tome 12', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (13, 'Tome 13', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (14, 'Tome 14', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (15, 'Tome 15', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (16, 'Tome 16', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (17, 'Tome 17', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (18, 'Tome 18', 'Scholar', 1900+i, 3.8);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (19, 'Tome 19', 'Scholar', 1900+i, NULL);
INSERT INTO [books] ([book_id], [title], [author], [published_year], [rating]) VALUES (20, 'Tome 20', 'Scholar', 1900+i, 3.8);
```
