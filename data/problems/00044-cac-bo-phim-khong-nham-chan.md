---
title: "Các bộ phim không nhàm chán"
slug: "cac-bo-phim-khong-nham-chan"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["FILTER", "ORDER BY", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Cinema`

| Column Name | Type |
| :--- | :--- |
| id | int |
| movie | varchar |
| description | varchar |
| rating | float |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về tên của một bộ phim (`movie`), thể loại hoặc mô tả (`description`), cùng với điểm đánh giá (`rating`) của bộ phim đó. `rating` là số thực có một chữ số thập phân nằm trong khoảng từ 0 đến 10.

Viết giải pháp SQL để tìm các bộ phim có `id` là số lẻ và mô tả (`description`) không phải là `"boring"`.

Trả về bảng kết quả được sắp xếp theo `rating` **giảm dần**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Cinema`:

| id | movie | description | rating |
| :--- | :--- | :--- | :--- |
| 1 | War | great 3D | 8.9 |
| 2 | Science | fiction | 8.5 |
| 3 | irish | boring | 6.2 |
| 4 | Ice song | Fantacy | 8.6 |
| 5 | House card | Interesting | 9.1 |

#### Kết quả đầu ra (Output):

| id | movie | description | rating |
| :--- | :--- | :--- | :--- |
| 5 | House card | Interesting | 9.1 |
| 1 | War | great 3D | 8.9 |

#### Giải thích:

Các bộ phim có mã ID lẻ gồm có: 1, 3 và 5. Phim có mã ID = 3 có mô tả là "boring" nên bị loại bỏ. Kết quả cuối cùng được sắp xếp giảm dần theo điểm rating.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT id, movie, description, rating
FROM Cinema
WHERE id % 2 = 1 AND description <> 'boring'
ORDER BY rating DESC;
```

```sql:solution:mssql
SELECT [id], [movie], [description], [rating]
FROM [Cinema]
WHERE [id] % 2 = 1 AND [description] <> 'boring'
ORDER BY [rating] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Cinema (
    id INT,
    movie VARCHAR(255),
    description VARCHAR(255),
    rating FLOAT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Cinema')
CREATE TABLE [Cinema] (
    [id] INT,
    [movie] VARCHAR(255),
    [description] VARCHAR(255),
    [rating] FLOAT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'War', 'great 3D', 8.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Science', 'fiction', 8.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'irish', 'boring', 6.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Ice song', 'Fantacy', 8.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'House card', 'Interesting', 9.1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'War', 'great 3D', 8.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Science', 'fiction', 8.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'irish', 'boring', 6.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Ice song', 'Fantacy', 8.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'House card', 'Interesting', 9.1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Action X', 'thriller', 7.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Comedy Y', 'funny', 8.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Drama Z', 'boring', 5.0);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Action X', 'thriller', 7.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Comedy Y', 'funny', 8.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Drama Z', 'boring', 5.0);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Film A', 'boring', 8.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Film B', 'boring', 9.0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Film A', 'boring', 8.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Film B', 'boring', 9.0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'horror', 5.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'comedy', 2.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'boring', 3.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'boring', 2.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'action', 1.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'horror', 7.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'sci-fi', 7.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'thriller', 6.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'romance', 4.2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'horror', 5.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'comedy', 2.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'boring', 3.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'boring', 2.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'action', 1.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'horror', 7.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'sci-fi', 7.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'thriller', 6.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'romance', 4.2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'sci-fi', 6.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'comedy', 5.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'documentary', 1.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'romance', 2.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'sci-fi', 1.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'thriller', 1.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'boring', 9.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'boring', 2.2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'sci-fi', 6.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'comedy', 5.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'documentary', 1.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'romance', 2.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'sci-fi', 1.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'thriller', 1.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'boring', 9.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'boring', 2.2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'boring', 7.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'action', 7.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'thriller', 7.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'romance', 4.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'boring', 6.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'documentary', 8.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'drama', 3.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'boring', 9.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'romance', 6.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (10, 'Movie_10', 'action', 3.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (11, 'Movie_11', 'action', 3.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (12, 'Movie_12', 'action', 6.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (13, 'Movie_13', 'documentary', 6.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (14, 'Movie_14', 'horror', 3.5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'boring', 7.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'action', 7.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'thriller', 7.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'romance', 4.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'boring', 6.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'documentary', 8.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'drama', 3.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'boring', 9.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'romance', 6.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (10, 'Movie_10', 'action', 3.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (11, 'Movie_11', 'action', 3.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (12, 'Movie_12', 'action', 6.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (13, 'Movie_13', 'documentary', 6.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (14, 'Movie_14', 'horror', 3.5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'documentary', 2.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'comedy', 4.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'comedy', 8.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'documentary', 7.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'thriller', 7.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'documentary', 5.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'drama', 2.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'action', 6.5);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'documentary', 2.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'comedy', 4.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'comedy', 8.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'documentary', 7.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'thriller', 7.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'documentary', 5.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'drama', 2.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'action', 6.5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'comedy', 3.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'action', 4.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'drama', 7.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'boring', 8.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'action', 3.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'sci-fi', 9.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'horror', 7.7);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'comedy', 3.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'action', 4.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'drama', 7.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'boring', 8.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'action', 3.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'sci-fi', 9.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'horror', 7.7);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'documentary', 3.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'boring', 1.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'boring', 3.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'thriller', 3.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'boring', 1.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'sci-fi', 2.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'drama', 6.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'comedy', 9.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'thriller', 6.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (10, 'Movie_10', 'boring', 1.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (11, 'Movie_11', 'documentary', 7.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (12, 'Movie_12', 'sci-fi', 7.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (13, 'Movie_13', 'horror', 8.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (14, 'Movie_14', 'boring', 1.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (15, 'Movie_15', 'boring', 6.0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'documentary', 3.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'boring', 1.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'boring', 3.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'thriller', 3.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'boring', 1.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'sci-fi', 2.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'drama', 6.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'comedy', 9.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'thriller', 6.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (10, 'Movie_10', 'boring', 1.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (11, 'Movie_11', 'documentary', 7.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (12, 'Movie_12', 'sci-fi', 7.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (13, 'Movie_13', 'horror', 8.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (14, 'Movie_14', 'boring', 1.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (15, 'Movie_15', 'boring', 6.0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'horror', 3.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'thriller', 7.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'boring', 3.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'boring', 9.2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'horror', 3.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'thriller', 7.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'boring', 3.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'boring', 9.2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'horror', 2.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'romance', 9.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'drama', 9.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'comedy', 9.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'thriller', 9.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'thriller', 4.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'horror', 5.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'boring', 2.4);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'horror', 2.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'romance', 9.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'drama', 9.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'comedy', 9.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'thriller', 9.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'thriller', 4.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'horror', 5.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'boring', 2.4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'action', 4.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'action', 5.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'boring', 6.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'drama', 2.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'action', 1.7);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'action', 4.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'action', 5.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'boring', 6.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'drama', 2.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'action', 1.7);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'thriller', 5.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'action', 6.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'sci-fi', 4.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'sci-fi', 9.2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'thriller', 5.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'action', 6.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'sci-fi', 4.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'sci-fi', 9.2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'drama', 7.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'comedy', 3.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'documentary', 9.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'documentary', 8.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'action', 1.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'boring', 2.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'action', 2.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'drama', 6.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'drama', 9.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (10, 'Movie_10', 'sci-fi', 8.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (11, 'Movie_11', 'romance', 3.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (12, 'Movie_12', 'sci-fi', 9.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (13, 'Movie_13', 'sci-fi', 3.3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'drama', 7.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'comedy', 3.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'documentary', 9.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'documentary', 8.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'action', 1.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'boring', 2.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'action', 2.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'drama', 6.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'drama', 9.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (10, 'Movie_10', 'sci-fi', 8.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (11, 'Movie_11', 'romance', 3.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (12, 'Movie_12', 'sci-fi', 9.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (13, 'Movie_13', 'sci-fi', 3.3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'drama', 6.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'drama', 5.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'sci-fi', 5.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'boring', 5.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'sci-fi', 7.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'boring', 5.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'thriller', 5.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'comedy', 8.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'sci-fi', 6.2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'drama', 6.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'drama', 5.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'sci-fi', 5.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'boring', 5.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'sci-fi', 7.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'boring', 5.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'thriller', 5.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'comedy', 8.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'sci-fi', 6.2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'boring', 5.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'drama', 4.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'romance', 3.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'thriller', 3.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'sci-fi', 5.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'thriller', 1.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'boring', 8.1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'boring', 5.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'drama', 4.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'romance', 3.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'thriller', 3.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'sci-fi', 5.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'thriller', 1.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'boring', 8.1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'action', 2.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'boring', 6.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'romance', 6.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'romance', 4.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'action', 6.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'action', 3.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'boring', 7.7);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'action', 2.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'boring', 6.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'romance', 6.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'romance', 4.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'action', 6.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'action', 3.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'boring', 7.7);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'action', 9.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'drama', 1.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'boring', 1.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'comedy', 3.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'comedy', 2.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'sci-fi', 1.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'boring', 5.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'romance', 1.7);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'action', 9.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'drama', 1.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'boring', 1.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'comedy', 3.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'comedy', 2.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'sci-fi', 1.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'boring', 5.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'romance', 1.7);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'action', 1.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'horror', 7.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'horror', 4.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'boring', 2.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'horror', 4.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'boring', 8.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'horror', 5.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'action', 1.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'action', 8.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (10, 'Movie_10', 'horror', 6.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (11, 'Movie_11', 'comedy', 8.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (12, 'Movie_12', 'documentary', 7.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (13, 'Movie_13', 'documentary', 6.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (14, 'Movie_14', 'thriller', 6.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (15, 'Movie_15', 'action', 4.5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'action', 1.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'horror', 7.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'horror', 4.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'boring', 2.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'horror', 4.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'boring', 8.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'horror', 5.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'action', 1.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'action', 8.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (10, 'Movie_10', 'horror', 6.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (11, 'Movie_11', 'comedy', 8.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (12, 'Movie_12', 'documentary', 7.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (13, 'Movie_13', 'documentary', 6.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (14, 'Movie_14', 'thriller', 6.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (15, 'Movie_15', 'action', 4.5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'horror', 7.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'boring', 9.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'horror', 4.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'horror', 7.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'drama', 2.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'sci-fi', 8.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'sci-fi', 3.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'horror', 4.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'documentary', 5.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (10, 'Movie_10', 'horror', 1.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (11, 'Movie_11', 'boring', 4.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (12, 'Movie_12', 'boring', 4.6);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'horror', 7.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'boring', 9.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'horror', 4.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'horror', 7.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'drama', 2.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'sci-fi', 8.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'sci-fi', 3.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'horror', 4.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'documentary', 5.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (10, 'Movie_10', 'horror', 1.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (11, 'Movie_11', 'boring', 4.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (12, 'Movie_12', 'boring', 4.6);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'thriller', 3.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'boring', 7.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'romance', 4.8);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'thriller', 3.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'boring', 7.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'romance', 4.8);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'romance', 8.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'thriller', 3.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'horror', 5.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'documentary', 4.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'action', 5.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'boring', 7.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'comedy', 9.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'sci-fi', 3.2);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'sci-fi', 6.0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'romance', 8.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'thriller', 3.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'horror', 5.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'documentary', 4.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'action', 5.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'boring', 7.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'comedy', 9.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'sci-fi', 3.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'sci-fi', 6.0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'boring', 5.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'documentary', 1.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'boring', 5.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'boring', 5.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'boring', 3.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'sci-fi', 1.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'horror', 1.8);
INSERT INTO Cinema (id, movie, description, rating) VALUES (8, 'Movie_8', 'boring', 6.0);
INSERT INTO Cinema (id, movie, description, rating) VALUES (9, 'Movie_9', 'documentary', 3.1);
INSERT INTO Cinema (id, movie, description, rating) VALUES (10, 'Movie_10', 'boring', 7.3);
INSERT INTO Cinema (id, movie, description, rating) VALUES (11, 'Movie_11', 'boring', 5.3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'boring', 5.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'documentary', 1.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'boring', 5.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'boring', 5.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'boring', 3.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'sci-fi', 1.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'horror', 1.8);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (8, 'Movie_8', 'boring', 6.0);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (9, 'Movie_9', 'documentary', 3.1);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (10, 'Movie_10', 'boring', 7.3);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (11, 'Movie_11', 'boring', 5.3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Movie_1', 'documentary', 3.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (2, 'Movie_2', 'thriller', 3.7);
INSERT INTO Cinema (id, movie, description, rating) VALUES (3, 'Movie_3', 'horror', 6.5);
INSERT INTO Cinema (id, movie, description, rating) VALUES (4, 'Movie_4', 'romance', 5.6);
INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Movie_5', 'romance', 3.4);
INSERT INTO Cinema (id, movie, description, rating) VALUES (6, 'Movie_6', 'action', 7.9);
INSERT INTO Cinema (id, movie, description, rating) VALUES (7, 'Movie_7', 'horror', 4.1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'Movie_1', 'documentary', 3.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Movie_2', 'thriller', 3.7);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'Movie_3', 'horror', 6.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Movie_4', 'romance', 5.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'Movie_5', 'romance', 3.4);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (6, 'Movie_6', 'action', 7.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (7, 'Movie_7', 'horror', 4.1);
```
