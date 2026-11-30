---
title: "Tìm những cuốn sách có đánh giá trái chiều"
slug: "tim-nhung-cuon-sach-co-danh-gia-trai-chieu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `books`

| Column Name | Type |
| :--- | :--- |
| book_id | int |
| title | varchar |
| author | varchar |
| genre | varchar |
| pages | int |

`book_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về mã sách, tên sách, tác giả, thể loại và số trang.

Bảng: `reading_sessions`

| Column Name | Type |
| :--- | :--- |
| session_id | int |
| book_id | int |
| reader_name | varchar |
| pages_read | int |
| session_rating | int |

`session_id` là khóa chính của bảng này.  
Mỗi dòng ghi nhận một lượt đọc sách của độc giả kèm điểm đánh giá `session_rating` theo thang điểm từ `1` đến `5`.

Viết một giải pháp SQL để tìm những cuốn sách có **đánh giá phân cực, trái chiều (polarized opinions)** - nhận được cả đánh giá rất cao và rất thấp từ các độc giả khác nhau:
- Có ít nhất một đánh giá $\ge 4$ và ít nhất một đánh giá $\le 2$.
- Chỉ xét những cuốn sách có **ít nhất 5 lượt đọc**.
- Độ chênh lệch điểm số `rating_spread = (điểm cao nhất - điểm thấp nhất)`.
- Điểm phân cực `polarization_score` = tỷ lệ các đánh giá cực đoan (điểm $\le 2$ hoặc $\ge 4$) chia cho tổng số lượt đọc.
- Chỉ giữ lại các cuốn sách có `polarization_score >= 0.6` (tối thiểu 60% đánh giá cực đoan).

Trả về kết quả gồm `book_id`, `title`, `author`, `rating_spread`, `polarization_score` sắp xếp theo `polarization_score` giảm dần, sau đó theo `title` giảm dần.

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
    (MAX(r.session_rating) - MIN(r.session_rating)) AS rating_spread,
    ROUND(SUM(CASE WHEN r.session_rating <= 2 OR r.session_rating >= 4 THEN 1 ELSE 0 END) / COUNT(*), 2) AS polarization_score
FROM books b
JOIN reading_sessions r ON b.book_id = r.book_id
GROUP BY b.book_id, b.title, b.author
HAVING COUNT(*) >= 5
   AND MAX(r.session_rating) >= 4
   AND MIN(r.session_rating) <= 2
   AND (SUM(CASE WHEN r.session_rating <= 2 OR r.session_rating >= 4 THEN 1 ELSE 0 END) / COUNT(*)) >= 0.6
ORDER BY polarization_score DESC, b.title DESC;
```

```sql:solution:mssql
SELECT 
    b.book_id,
    b.title,
    b.author,
    (MAX(r.session_rating) - MIN(r.session_rating)) AS rating_spread,
    ROUND(CAST(SUM(CASE WHEN r.session_rating <= 2 OR r.session_rating >= 4 THEN 1.0 ELSE 0 END) AS FLOAT) / COUNT(*), 2) AS polarization_score
FROM books b
JOIN reading_sessions r ON b.book_id = r.book_id
GROUP BY b.book_id, b.title, b.author
HAVING COUNT(*) >= 5
   AND MAX(r.session_rating) >= 4
   AND MIN(r.session_rating) <= 2
   AND (CAST(SUM(CASE WHEN r.session_rating <= 2 OR r.session_rating >= 4 THEN 1.0 ELSE 0 END) AS FLOAT) / COUNT(*)) >= 0.6
ORDER BY polarization_score DESC, b.title DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS books (
    book_id INT,
    title VARCHAR(255),
    author VARCHAR(255),
    genre VARCHAR(100),
    pages INT
);

CREATE TABLE IF NOT EXISTS reading_sessions (
    session_id INT,
    book_id INT,
    reader_name VARCHAR(255),
    pages_read INT,
    session_rating INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'books')
CREATE TABLE [books] (
    [book_id] INT,
    [title] VARCHAR(255),
    [author] VARCHAR(255),
    [genre] VARCHAR(100),
    [pages] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'reading_sessions')
CREATE TABLE [reading_sessions] (
    [session_id] INT,
    [book_id] INT,
    [reader_name] VARCHAR(255),
    [pages_read] INT,
    [session_rating] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (1, 'The Great Gatsby', 'F. Scott', 'Fiction', 180);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (1, 1, 'Reader A', 180, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (2, 1, 'Reader B', 180, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (3, 1, 'Reader C', 180, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (4, 1, 'Reader D', 180, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (5, 1, 'Reader E', 180, 4);
```

```testcase:001-sample:sample:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (1, 'The Great Gatsby', 'F. Scott', 'Fiction', 180);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (1, 1, 'Reader A', 180, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (2, 1, 'Reader B', 180, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (3, 1, 'Reader C', 180, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (4, 1, 'Reader D', 180, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (5, 1, 'Reader E', 180, 4);
```

```testcase:002-sample:sample:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (2, 'To Kill a Mockingbird', 'Harper Lee', 'Fiction', 281);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (10, 2, 'R1', 200, 3);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (11, 2, 'R2', 200, 3);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (12, 2, 'R3', 200, 3);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (13, 2, 'R4', 200, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (14, 2, 'R5', 200, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (2, 'To Kill a Mockingbird', 'Harper Lee', 'Fiction', 281);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (10, 2, 'R1', 200, 3);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (11, 2, 'R2', 200, 3);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (12, 2, 'R3', 200, 3);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (13, 2, 'R4', 200, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (14, 2, 'R5', 200, 2);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (40, 'Book 4', 'Author 4', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (41, 40, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (42, 40, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (43, 40, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (44, 40, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (45, 40, 'R5', 100, 5);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (40, 'Book 4', 'Author 4', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (41, 40, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (42, 40, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (43, 40, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (44, 40, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (45, 40, 'R5', 100, 5);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (50, 'Book 5', 'Author 5', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (51, 50, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (52, 50, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (53, 50, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (54, 50, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (55, 50, 'R5', 100, 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (50, 'Book 5', 'Author 5', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (51, 50, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (52, 50, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (53, 50, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (54, 50, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (55, 50, 'R5', 100, 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (60, 'Book 6', 'Author 6', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (61, 60, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (62, 60, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (63, 60, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (64, 60, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (65, 60, 'R5', 100, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (60, 'Book 6', 'Author 6', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (61, 60, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (62, 60, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (63, 60, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (64, 60, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (65, 60, 'R5', 100, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (70, 'Book 7', 'Author 7', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (71, 70, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (72, 70, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (73, 70, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (74, 70, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (75, 70, 'R5', 100, 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (70, 'Book 7', 'Author 7', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (71, 70, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (72, 70, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (73, 70, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (74, 70, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (75, 70, 'R5', 100, 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (80, 'Book 8', 'Author 8', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (81, 80, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (82, 80, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (83, 80, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (84, 80, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (85, 80, 'R5', 100, 5);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (80, 'Book 8', 'Author 8', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (81, 80, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (82, 80, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (83, 80, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (84, 80, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (85, 80, 'R5', 100, 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (90, 'Book 9', 'Author 9', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (91, 90, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (92, 90, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (93, 90, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (94, 90, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (95, 90, 'R5', 100, 3);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (90, 'Book 9', 'Author 9', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (91, 90, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (92, 90, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (93, 90, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (94, 90, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (95, 90, 'R5', 100, 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (100, 'Book 10', 'Author 10', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (101, 100, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (102, 100, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (103, 100, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (104, 100, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (105, 100, 'R5', 100, 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (100, 'Book 10', 'Author 10', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (101, 100, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (102, 100, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (103, 100, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (104, 100, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (105, 100, 'R5', 100, 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (110, 'Book 11', 'Author 11', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (111, 110, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (112, 110, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (113, 110, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (114, 110, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (115, 110, 'R5', 100, 3);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (110, 'Book 11', 'Author 11', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (111, 110, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (112, 110, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (113, 110, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (114, 110, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (115, 110, 'R5', 100, 3);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (120, 'Book 12', 'Author 12', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (121, 120, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (122, 120, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (123, 120, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (124, 120, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (125, 120, 'R5', 100, 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (120, 'Book 12', 'Author 12', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (121, 120, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (122, 120, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (123, 120, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (124, 120, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (125, 120, 'R5', 100, 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (130, 'Book 13', 'Author 13', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (131, 130, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (132, 130, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (133, 130, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (134, 130, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (135, 130, 'R5', 100, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (130, 'Book 13', 'Author 13', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (131, 130, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (132, 130, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (133, 130, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (134, 130, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (135, 130, 'R5', 100, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (140, 'Book 14', 'Author 14', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (141, 140, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (142, 140, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (143, 140, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (144, 140, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (145, 140, 'R5', 100, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (140, 'Book 14', 'Author 14', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (141, 140, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (142, 140, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (143, 140, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (144, 140, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (145, 140, 'R5', 100, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (150, 'Book 15', 'Author 15', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (151, 150, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (152, 150, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (153, 150, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (154, 150, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (155, 150, 'R5', 100, 3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (150, 'Book 15', 'Author 15', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (151, 150, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (152, 150, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (153, 150, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (154, 150, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (155, 150, 'R5', 100, 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (160, 'Book 16', 'Author 16', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (161, 160, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (162, 160, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (163, 160, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (164, 160, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (165, 160, 'R5', 100, 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (160, 'Book 16', 'Author 16', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (161, 160, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (162, 160, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (163, 160, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (164, 160, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (165, 160, 'R5', 100, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (170, 'Book 17', 'Author 17', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (171, 170, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (172, 170, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (173, 170, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (174, 170, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (175, 170, 'R5', 100, 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (170, 'Book 17', 'Author 17', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (171, 170, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (172, 170, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (173, 170, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (174, 170, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (175, 170, 'R5', 100, 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (180, 'Book 18', 'Author 18', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (181, 180, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (182, 180, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (183, 180, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (184, 180, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (185, 180, 'R5', 100, 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (180, 'Book 18', 'Author 18', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (181, 180, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (182, 180, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (183, 180, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (184, 180, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (185, 180, 'R5', 100, 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (190, 'Book 19', 'Author 19', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (191, 190, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (192, 190, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (193, 190, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (194, 190, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (195, 190, 'R5', 100, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (190, 'Book 19', 'Author 19', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (191, 190, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (192, 190, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (193, 190, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (194, 190, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (195, 190, 'R5', 100, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (200, 'Book 20', 'Author 20', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (201, 200, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (202, 200, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (203, 200, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (204, 200, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (205, 200, 'R5', 100, 5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (200, 'Book 20', 'Author 20', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (201, 200, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (202, 200, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (203, 200, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (204, 200, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (205, 200, 'R5', 100, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (210, 'Book 21', 'Author 21', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (211, 210, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (212, 210, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (213, 210, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (214, 210, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (215, 210, 'R5', 100, 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (210, 'Book 21', 'Author 21', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (211, 210, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (212, 210, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (213, 210, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (214, 210, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (215, 210, 'R5', 100, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (220, 'Book 22', 'Author 22', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (221, 220, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (222, 220, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (223, 220, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (224, 220, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (225, 220, 'R5', 100, 5);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (220, 'Book 22', 'Author 22', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (221, 220, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (222, 220, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (223, 220, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (224, 220, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (225, 220, 'R5', 100, 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (230, 'Book 23', 'Author 23', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (231, 230, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (232, 230, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (233, 230, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (234, 230, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (235, 230, 'R5', 100, 3);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (230, 'Book 23', 'Author 23', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (231, 230, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (232, 230, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (233, 230, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (234, 230, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (235, 230, 'R5', 100, 3);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (240, 'Book 24', 'Author 24', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (241, 240, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (242, 240, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (243, 240, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (244, 240, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (245, 240, 'R5', 100, 5);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (240, 'Book 24', 'Author 24', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (241, 240, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (242, 240, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (243, 240, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (244, 240, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (245, 240, 'R5', 100, 5);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO books (book_id, title, author, genre, pages) VALUES (250, 'Book 25', 'Author 25', 'Genre', 300);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (251, 250, 'R1', 100, 5);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (252, 250, 'R2', 100, 1);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (253, 250, 'R3', 100, 4);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (254, 250, 'R4', 100, 2);
INSERT INTO reading_sessions (session_id, book_id, reader_name, pages_read, session_rating) VALUES (255, 250, 'R5', 100, 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [books] ([book_id], [title], [author], [genre], [pages]) VALUES (250, 'Book 25', 'Author 25', 'Genre', 300);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (251, 250, 'R1', 100, 5);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (252, 250, 'R2', 100, 1);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (253, 250, 'R3', 100, 4);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (254, 250, 'R4', 100, 2);
INSERT INTO [reading_sessions] ([session_id], [book_id], [reader_name], [pages_read], [session_rating]) VALUES (255, 250, 'R5', 100, 3);
```
