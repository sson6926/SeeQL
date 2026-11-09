---
title: "Tìm các sách đã hết bản sao sẵn có"
slug: "tim-cac-sach-da-het-ban-sao-san-co"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `library_books`

| Column Name | Type |
| :--- | :--- |
| book_id | int |
| title | varchar |
| author | varchar |
| genre | varchar |
| publication_year | int |
| total_copies | int |

`book_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một đầu sách trong thư viện, bao gồm mã sách, tiêu đề, tác giả, thể loại, năm xuất bản và tổng số bản sao hiện có (`total_copies`).

Bảng: `borrowing_records`

| Column Name | Type |
| :--- | :--- |
| record_id | int |
| book_id | int |
| borrower_name | varchar |
| borrow_date | date |
| return_date | date |

`record_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một lượt mượn sách. Nếu `return_date` mang giá trị `NULL`, điều đó có nghĩa là cuốn sách vẫn đang được mượn và chưa được trả lại thư viện.

Viết một giải pháp SQL để tìm tất cả các cuốn sách **hiện đã hết bản sao sẵn có** trong thư viện. Một cuốn sách được coi là hết bản sao nếu số người đang mượn cuốn sách đó (các bản ghi có `return_date IS NULL`) đúng bằng tổng số bản sao của cuốn sách (`total_copies`).

Trả về bảng kết quả gồm các cột `book_id`, `title`, `author`, `genre`, `publication_year`, `current_borrowers` được sắp xếp theo:
1. `current_borrowers` giảm dần,
2. `title` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `library_books`:

| book_id | title | author | genre | publication_year | total_copies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | The Great Gatsby | F. Scott Fitzgerald | Classic | 1925 | 3 |
| 2 | To Kill a Mockingbird | Harper Lee | Classic | 1960 | 2 |
| 3 | 1984 | George Orwell | Dystopian | 1949 | 4 |

Bảng `borrowing_records`:

| record_id | book_id | borrower_name | borrow_date | return_date |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | Alice | 2023-09-01 | NULL |
| 2 | 1 | Bob | 2023-09-05 | NULL |
| 3 | 1 | Charlie | 2023-09-10 | NULL |
| 4 | 2 | David | 2023-09-02 | NULL |
| 5 | 2 | Emma | 2023-09-03 | 2023-09-15 |
| 6 | 3 | Frank | 2023-09-01 | NULL |

#### Kết quả đầu ra (Output):

| book_id | title | author | genre | publication_year | current_borrowers |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | The Great Gatsby | F. Scott Fitzgerald | Classic | 1925 | 3 |

#### Giải thích:

- Sách 1 (`The Great Gatsby`): Có 3 bản sao (`total_copies = 3`). Có 3 bản ghi mượn với `return_date` là NULL (Alice, Bob, Charlie). Như vậy `current_borrowers = 3 = total_copies` -> Hết sách.
- Sách 2 (`To Kill a Mockingbird`): Có 2 bản sao. David đang mượn (NULL), nhưng Emma đã trả sách vào ngày 2023-09-15. Do đó `current_borrowers = 1 < 2` -> Vẫn còn 1 bản sao.
- Sách 3 (`1984`): Có 4 bản sao, chỉ có 1 người đang mượn -> Vẫn còn 3 bản sao.
- Do đó chỉ có Sách 1 xuất hiện trong kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    b.book_id,
    b.title,
    b.author,
    b.genre,
    b.publication_year,
    COUNT(r.record_id) AS current_borrowers
FROM library_books b
JOIN borrowing_records r ON b.book_id = r.book_id
WHERE r.return_date IS NULL
GROUP BY b.book_id, b.title, b.author, b.genre, b.publication_year, b.total_copies
HAVING COUNT(r.record_id) = b.total_copies
ORDER BY current_borrowers DESC, b.title ASC;
```

```sql:solution:mssql
SELECT
    b.[book_id],
    b.[title],
    b.[author],
    b.[genre],
    b.[publication_year],
    COUNT(r.[record_id]) AS [current_borrowers]
FROM [library_books] b
JOIN [borrowing_records] r ON b.[book_id] = r.[book_id]
WHERE r.[return_date] IS NULL
GROUP BY b.[book_id], b.[title], b.[author], b.[genre], b.[publication_year], b.[total_copies]
HAVING COUNT(r.[record_id]) = b.[total_copies]
ORDER BY [current_borrowers] DESC, b.[title] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS library_books (
    book_id INT,
    title VARCHAR(255),
    author VARCHAR(255),
    genre VARCHAR(100),
    publication_year INT,
    total_copies INT
);

CREATE TABLE IF NOT EXISTS borrowing_records (
    record_id INT,
    book_id INT,
    borrower_name VARCHAR(255),
    borrow_date DATE,
    return_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'library_books')
CREATE TABLE [library_books] (
    [book_id] INT,
    [title] VARCHAR(255),
    [author] VARCHAR(255),
    [genre] VARCHAR(100),
    [publication_year] INT,
    [total_copies] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'borrowing_records')
CREATE TABLE [borrowing_records] (
    [record_id] INT,
    [book_id] INT,
    [borrower_name] VARCHAR(255),
    [borrow_date] DATE,
    [return_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'The Great Gatsby', 'F. Scott Fitzgerald', 'Classic', 1925, 3);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'To Kill a Mockingbird', 'Harper Lee', 'Classic', 1960, 2);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (3, '1984', 'George Orwell', 'Dystopian', 1949, 4);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Alice', '2023-09-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'Bob', '2023-09-05', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 1, 'Charlie', '2023-09-10', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (4, 2, 'David', '2023-09-02', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (5, 2, 'Emma', '2023-09-03', '2023-09-15');
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (6, 3, 'Frank', '2023-09-01', NULL);
```

```testcase:001-sample:sample:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'The Great Gatsby', 'F. Scott Fitzgerald', 'Classic', 1925, 3);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'To Kill a Mockingbird', 'Harper Lee', 'Classic', 1960, 2);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (3, '1984', 'George Orwell', 'Dystopian', 1949, 4);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Alice', '2023-09-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'Bob', '2023-09-05', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 1, 'Charlie', '2023-09-10', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (4, 2, 'David', '2023-09-02', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (5, 2, 'Emma', '2023-09-03', '2023-09-15');
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (6, 3, 'Frank', '2023-09-01', NULL);
```

```testcase:002-sample:sample:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Book A', 'Author 1', 'Fiction', 2000, 1);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'Book B', 'Author 2', 'Fiction', 2010, 2);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'User 1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 2, 'User 2', '2023-01-02', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 2, 'User 3', '2023-01-03', NULL);
```

```testcase:002-sample:sample:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Book A', 'Author 1', 'Fiction', 2000, 1);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'Book B', 'Author 2', 'Fiction', 2010, 2);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'User 1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 2, 'User 2', '2023-01-02', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 2, 'User 3', '2023-01-03', NULL);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (10, 'Solo Copy', 'Auth', 'Tech', 2021, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 10, 'John', '2023-02-01', NULL);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (10, 'Solo Copy', 'Auth', 'Tech', 2021, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 10, 'John', '2023-02-01', NULL);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (10, 'Solo Copy', 'Auth', 'Tech', 2021, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 10, 'John', '2023-02-01', '2023-02-10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (10, 'Solo Copy', 'Auth', 'Tech', 2021, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 10, 'John', '2023-02-01', '2023-02-10');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Unborrowed', 'Auth', 'Art', 1999, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Unborrowed', 'Auth', 'Art', 1999, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Zeta Story', 'A1', 'G1', 2020, 2);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'Alpha Story', 'A2', 'G2', 2020, 2);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'U2', '2023-01-02', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 2, 'U3', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (4, 2, 'U4', '2023-01-02', NULL);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Zeta Story', 'A1', 'G1', 2020, 2);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'Alpha Story', 'A2', 'G2', 2020, 2);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'U2', '2023-01-02', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 2, 'U3', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (4, 2, 'U4', '2023-01-02', NULL);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Half Free', 'Auth', 'Sci-Fi', 2015, 3);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'U2', '2023-01-02', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 1, 'U3', '2023-01-03', '2023-01-10');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Half Free', 'Auth', 'Sci-Fi', 2015, 3);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'U2', '2023-01-02', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 1, 'U3', '2023-01-03', '2023-01-10');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Popular', 'Celebrity', 'Bio', 2023, 5);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'U1', '2023-05-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'U2', '2023-05-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 1, 'U3', '2023-05-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (4, 1, 'U4', '2023-05-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (5, 1, 'U5', '2023-05-01', NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Popular', 'Celebrity', 'Bio', 2023, 5);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'U1', '2023-05-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'U2', '2023-05-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 1, 'U3', '2023-05-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (4, 1, 'U4', '2023-05-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (5, 1, 'U5', '2023-05-01', NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Ancient Scroll', 'Homer', 'Epic', -800, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Scholar', '2023-01-01', NULL);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Ancient Scroll', 'Homer', 'Epic', -800, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Scholar', '2023-01-01', NULL);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Book 1', 'Author A', 'Cat', 2010, 1);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'Book 2', 'Author B', 'Dog', 2012, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Alice', '2023-03-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 2, 'Alice', '2023-03-01', NULL);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Book 1', 'Author A', 'Cat', 2010, 1);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'Book 2', 'Author B', 'Dog', 2012, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Alice', '2023-03-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 2, 'Alice', '2023-03-01', NULL);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Cyclic Book', 'Author C', 'Drama', 2018, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Old User', '2022-01-01', '2022-01-15');
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'Current User', '2023-01-01', NULL);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Cyclic Book', 'Author C', 'Drama', 2018, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Old User', '2022-01-01', '2022-01-15');
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'Current User', '2023-01-01', NULL);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'G1 Book', 'Auth', 'Mystery', 2019, 1);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'G2 Book', 'Auth', 'Thriller', 2020, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Reader A', '2023-04-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 2, 'Reader B', '2023-04-01', NULL);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'G1 Book', 'Auth', 'Mystery', 2019, 1);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'G2 Book', 'Auth', 'Thriller', 2020, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Reader A', '2023-04-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 2, 'Reader B', '2023-04-01', NULL);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Lost Book', 'Unknown', 'None', 2000, 0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Lost Book', 'Unknown', 'None', 2000, 0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1000000, 'Future Guide', 'AI', 'Tech', 2050, 2);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (999999, 1000000, 'Cyborg 1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1000000, 1000000, 'Cyborg 2', '2023-01-02', NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1000000, 'Future Guide', 'AI', 'Tech', 2050, 2);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (999999, 1000000, 'Cyborg 1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1000000, 1000000, 'Cyborg 2', '2023-01-02', NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'SQL & Beyond: A Hitchhiker's Guide', 'Expert', 'Tech', 2022, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Dev', '2023-01-01', NULL);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'SQL & Beyond: A Hitchhiker's Guide', 'Expert', 'Tech', 2022, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Dev', '2023-01-01', NULL);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'A', 'Auth', 'G', 2020, 5);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'B', 'Auth', 'G', 2020, 5);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'U', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 2, 'U', '2023-01-01', NULL);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'A', 'Auth', 'G', 2020, 5);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'B', 'Auth', 'G', 2020, 5);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'U', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 2, 'U', '2023-01-01', NULL);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'X', 'A', 'G', 2020, 1);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'Y', 'A', 'G', 2020, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 2, 'U2', '2023-01-01', NULL);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'X', 'A', 'G', 2020, 1);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'Y', 'A', 'G', 2020, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 2, 'U2', '2023-01-01', NULL);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'History', 'Historian', 'Hist', 1980, 2);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'P1', '2023-01-01', '2023-01-10');
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'P2', '2023-01-05', '2023-01-15');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'History', 'Historian', 'Hist', 1980, 2);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'P1', '2023-01-01', '2023-01-10');
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'P2', '2023-01-05', '2023-01-15');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Deep Dive', 'Author D', 'Tech', 2021, 3);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Past 1', '2022-01-01', '2022-01-10');
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'Past 2', '2022-02-01', '2022-02-10');
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 1, 'Now 1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (4, 1, 'Now 2', '2023-01-02', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (5, 1, 'Now 3', '2023-01-03', NULL);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Deep Dive', 'Author D', 'Tech', 2021, 3);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Past 1', '2022-01-01', '2022-01-10');
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'Past 2', '2022-02-01', '2022-02-10');
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 1, 'Now 1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (4, 1, 'Now 2', '2023-01-02', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (5, 1, 'Now 3', '2023-01-03', NULL);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Low Borrow', 'A', 'G', 2020, 1);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'High Borrow', 'B', 'G', 2020, 3);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 2, 'U2', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 2, 'U3', '2023-01-02', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (4, 2, 'U4', '2023-01-03', NULL);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Low Borrow', 'A', 'G', 2020, 1);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'High Borrow', 'B', 'G', 2020, 3);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'U1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 2, 'U2', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 2, 'U3', '2023-01-02', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (4, 2, 'U4', '2023-01-03', NULL);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'A', 'B', 'C', 2020, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'A', 'B', 'C', 2020, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Ghost', '2023-01-01', NULL);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Ghost', '2023-01-01', NULL);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'Calculus', 'Newton', 'Math', 1700, 1);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'Calculus', 'Leibniz', 'Math', 1700, 1);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Student 1', '2023-01-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 2, 'Student 2', '2023-01-01', NULL);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'Calculus', 'Newton', 'Math', 1700, 1);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'Calculus', 'Leibniz', 'Math', 1700, 1);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Student 1', '2023-01-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 2, 'Student 2', '2023-01-01', NULL);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (1, 'The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 1937, 2);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (2, 'Dune', 'Frank Herbert', 'Sci-Fi', 1965, 3);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (3, 'Foundation', 'Isaac Asimov', 'Sci-Fi', 1951, 1);
INSERT INTO library_books (book_id, title, author, genre, publication_year, total_copies) VALUES (4, 'Neuromancer', 'William Gibson', 'Cyberpunk', 1984, 2);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (1, 1, 'Alice', '2023-08-01', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (2, 1, 'Bob', '2023-08-05', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (3, 2, 'Charlie', '2023-08-10', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (4, 2, 'David', '2023-08-11', '2023-08-20');
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (5, 3, 'Emma', '2023-08-15', NULL);
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (6, 4, 'Frank', '2023-08-01', '2023-08-10');
INSERT INTO borrowing_records (record_id, book_id, borrower_name, borrow_date, return_date) VALUES (7, 4, 'Grace', '2023-08-15', NULL);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (1, 'The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 1937, 2);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (2, 'Dune', 'Frank Herbert', 'Sci-Fi', 1965, 3);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (3, 'Foundation', 'Isaac Asimov', 'Sci-Fi', 1951, 1);
INSERT INTO [library_books] ([book_id], [title], [author], [genre], [publication_year], [total_copies]) VALUES (4, 'Neuromancer', 'William Gibson', 'Cyberpunk', 1984, 2);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (1, 1, 'Alice', '2023-08-01', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (2, 1, 'Bob', '2023-08-05', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (3, 2, 'Charlie', '2023-08-10', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (4, 2, 'David', '2023-08-11', '2023-08-20');
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (5, 3, 'Emma', '2023-08-15', NULL);
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (6, 4, 'Frank', '2023-08-01', '2023-08-10');
INSERT INTO [borrowing_records] ([record_id], [book_id], [borrower_name], [borrow_date], [return_date]) VALUES (7, 4, 'Grace', '2023-08-15', NULL);
```
