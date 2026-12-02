---
title: "Đánh giá phim"
slug: "danh-gia-phim"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "UNION", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Movies`

| Column Name | Type |
| :--- | :--- |
| movie_id | int |
| title | varchar |

`movie_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi bộ phim có một tiêu đề duy nhất.

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| name | varchar |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi người dùng có một tên duy nhất.

Bảng: `MovieRating`

| Column Name | Type |
| :--- | :--- |
| movie_id | int |
| user_id | int |
| rating | int |
| created_at | date |

Tổ hợp `(movie_id, user_id)` là khóa chính của bảng này.  
Mỗi dòng lưu thông tin đánh giá `rating` (từ 1 đến 5 sao) của người dùng `user_id` cho bộ phim `movie_id` vào ngày `created_at`.

Viết giải pháp SQL để:
1. Tìm tên của người dùng đã đánh giá số lượng phim nhiều nhất. Trong trường hợp hòa nhau về số lượng đánh giá, trả về người dùng có tên theo thứ tự từ điển (alphabet) nhỏ hơn.
2. Tìm tên bộ phim có điểm đánh giá trung bình (`AVG(rating)`) cao nhất trong **tháng 2 năm 2020**. Trong trường hợp hòa nhau về điểm số trung bình, trả về bộ phim có tiêu đề theo thứ tự từ điển (alphabet) nhỏ hơn.

Bảng kết quả gồm một cột duy nhất `results` với 2 dòng tương ứng với kết quả của 2 yêu cầu trên.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Movies`:

| movie_id | title |
| :--- | :--- |
| 1 | Avengers |
| 2 | Frozen 2 |
| 3 | Joker |

Bảng `Users`:

| user_id | name |
| :--- | :--- |
| 1 | Daniel |
| 2 | Monica |
| 3 | Maria |
| 4 | James |

Bảng `MovieRating`:

| movie_id | user_id | rating | created_at |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 3 | 2020-01-12 |
| 1 | 2 | 4 | 2020-02-11 |
| 1 | 3 | 2 | 2020-02-12 |
| 1 | 4 | 1 | 2020-01-01 |
| 2 | 1 | 5 | 2020-02-17 |
| 2 | 2 | 2 | 2020-02-01 |
| 2 | 3 | 2 | 2020-03-01 |
| 3 | 1 | 3 | 2020-02-22 |
| 3 | 2 | 4 | 2020-02-25 |

#### Kết quả đầu ra (Output):

| results |
| :--- |
| Daniel |
| Frozen 2 |

#### Giải thích:

- Người dùng Daniel và Monica đều đã đánh giá 3 bộ phim (nhiều nhất). Do tên 'Daniel' đứng trước 'Monica' trong thứ tự từ điển nên chọn 'Daniel'.
- Trong tháng 2/2020:
  - Phim 'Avengers' có điểm trung bình là (4 + 2) / 2 = 3.0.
  - Phim 'Frozen 2' có điểm trung bình là (5 + 2) / 2 = 3.5.
  - Phim 'Joker' có điểm trung bình là (3 + 4) / 2 = 3.5.
  - Hai phim 'Frozen 2' và 'Joker' đều có điểm trung bình cao nhất là 3.5. Theo thứ tự từ điển, 'Frozen 2' đứng trước 'Joker' nên chọn 'Frozen 2'.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
(
    SELECT u.name AS results
    FROM Users u
    JOIN MovieRating mr ON u.user_id = mr.user_id
    GROUP BY u.user_id, u.name
    ORDER BY COUNT(*) DESC, u.name ASC
    LIMIT 1
)
UNION ALL
(
    SELECT m.title AS results
    FROM Movies m
    JOIN MovieRating mr ON m.movie_id = mr.movie_id
    WHERE mr.created_at BETWEEN '2020-02-01' AND '2020-02-29'
    GROUP BY m.movie_id, m.title
    ORDER BY AVG(mr.rating * 1.0) DESC, m.title ASC
    LIMIT 1
);
```

```sql:solution:mssql
SELECT results FROM (
    SELECT TOP 1 u.[name] AS results
    FROM [Users] u
    JOIN [MovieRating] mr ON u.[user_id] = mr.[user_id]
    GROUP BY u.[user_id], u.[name]
    ORDER BY COUNT(*) DESC, u.[name] ASC
) t1
UNION ALL
SELECT results FROM (
    SELECT TOP 1 m.[title] AS results
    FROM [Movies] m
    JOIN [MovieRating] mr ON m.[movie_id] = mr.[movie_id]
    WHERE mr.[created_at] BETWEEN '2020-02-01' AND '2020-02-29'
    GROUP BY m.[movie_id], m.[title]
    ORDER BY AVG(mr.[rating] * 1.0) DESC, m.[title] ASC
) t2;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Movies (
    movie_id INT,
    title VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS MovieRating (
    movie_id INT,
    user_id INT,
    rating INT,
    created_at DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Movies')
CREATE TABLE [Movies] (
    [movie_id] INT,
    [title] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'MovieRating')
CREATE TABLE [MovieRating] (
    [movie_id] INT,
    [user_id] INT,
    [rating] INT,
    [created_at] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Avengers');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Frozen 2');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Joker');

INSERT INTO Users (user_id, name) VALUES ('1', 'Daniel');

INSERT INTO Users (user_id, name) VALUES ('2', 'Monica');

INSERT INTO Users (user_id, name) VALUES ('3', 'Maria');

INSERT INTO Users (user_id, name) VALUES ('4', 'James');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-01-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-11');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '2', '2020-02-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '4', '1', '2020-01-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '5', '2020-02-17');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '2', '2020-03-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '3', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '4', '2020-02-25');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Avengers');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Frozen 2');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Joker');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Daniel');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Monica');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Maria');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'James');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-01-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-11');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 2, '2020-02-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 4, 1, '2020-01-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 5, '2020-02-17');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 2, '2020-03-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 3, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 4, '2020-02-25');
```

```testcase:002-sample:sample:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Avengers');

INSERT INTO Movies (movie_id, title) VALUES ('1', 'Avengers');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Frozen 2');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Frozen 2');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Joker');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Joker');

INSERT INTO Users (user_id, name) VALUES ('1', 'Daniel');

INSERT INTO Users (user_id, name) VALUES ('1', 'Daniel');

INSERT INTO Users (user_id, name) VALUES ('2', 'Monica');

INSERT INTO Users (user_id, name) VALUES ('2', 'Monica');

INSERT INTO Users (user_id, name) VALUES ('3', 'Maria');

INSERT INTO Users (user_id, name) VALUES ('3', 'Maria');

INSERT INTO Users (user_id, name) VALUES ('4', 'James');

INSERT INTO Users (user_id, name) VALUES ('4', 'James');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-01-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-01-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-11');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-11');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '2', '2020-02-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '2', '2020-02-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '4', '1', '2020-01-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '4', '1', '2020-01-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '5', '2020-02-17');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '5', '2020-02-17');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '2', '2020-03-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '2', '2020-03-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '3', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '3', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '4', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '4', '2020-02-25');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Avengers');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Avengers');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Frozen 2');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Frozen 2');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Joker');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Joker');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Daniel');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Daniel');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Monica');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Monica');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Maria');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Maria');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'James');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'James');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-01-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-01-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-11');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-11');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 2, '2020-02-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 2, '2020-02-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 4, 1, '2020-01-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 4, 1, '2020-01-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 5, '2020-02-17');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 5, '2020-02-17');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 2, '2020-03-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 2, '2020-03-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 3, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 3, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 4, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 4, '2020-02-25');
```

```testcase:003-sample:sample:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Avengers');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Avengers');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Inception');

INSERT INTO Users (user_id, name) VALUES ('1', 'Alice');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '5', '2020-02-10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Inception');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Alice');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 5, '2020-02-10');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'M1');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'M2');

INSERT INTO Users (user_id, name) VALUES ('1', 'Zoe');

INSERT INTO Users (user_id, name) VALUES ('2', 'Anna');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '4', '2020-02-05');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '5', '2020-02-05');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'M1');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'M2');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Zoe');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Anna');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 4, '2020-02-05');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 5, '2020-02-05');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Beta');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Alpha');

INSERT INTO Users (user_id, name) VALUES ('1', 'John');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '5', '2020-02-10');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '5', '2020-02-11');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Beta');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Alpha');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'John');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 5, '2020-02-10');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 5, '2020-02-11');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'MovieA');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'MovieB');

INSERT INTO Users (user_id, name) VALUES ('1', 'Bob');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '5', '2020-01-10');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '4', '2020-02-10');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'MovieA');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'MovieB');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Bob');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 5, '2020-01-10');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 4, '2020-02-10');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Titanic');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Avatar');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Matrix');

INSERT INTO Users (user_id, name) VALUES ('1', 'Neo');

INSERT INTO Users (user_id, name) VALUES ('2', 'Trinity');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-02-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '4', '2020-02-02');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '5', '2020-02-03');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '5', '2020-02-04');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Titanic');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Avatar');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Matrix');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Neo');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Trinity');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-02-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 4, '2020-02-02');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 5, '2020-02-03');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 5, '2020-02-04');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Arrival');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Tenet');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Gladiator');

INSERT INTO Movies (movie_id, title) VALUES ('4', 'Interstellar');

INSERT INTO Users (user_id, name) VALUES ('1', 'Ivy');

INSERT INTO Users (user_id, name) VALUES ('2', 'Eva');

INSERT INTO Users (user_id, name) VALUES ('3', 'Charlie');

INSERT INTO Users (user_id, name) VALUES ('4', 'Grace');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '3', '1', '2020-02-09');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '3', '2020-02-05');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '4', '5', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '3', '2', '2020-02-23');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '1', '2020-02-06');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '4', '2020-02-17');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Arrival');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Tenet');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Gladiator');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (4, 'Interstellar');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Ivy');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Eva');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Grace');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 3, 1, '2020-02-09');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 3, '2020-02-05');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 4, 5, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 3, 2, '2020-02-23');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 1, '2020-02-06');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 4, '2020-02-17');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Interstellar');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Gladiator');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Memento');

INSERT INTO Users (user_id, name) VALUES ('1', 'Henry');

INSERT INTO Users (user_id, name) VALUES ('2', 'Charlie');

INSERT INTO Users (user_id, name) VALUES ('3', 'Grace');

INSERT INTO Users (user_id, name) VALUES ('4', 'Eva');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '3', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '4', '4', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '3', '2020-02-28');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '5', '2020-02-21');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '1', '2020-02-24');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '4', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '1', '2020-02-19');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-19');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '4', '2020-02-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-03');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '4', '3', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '1', '2020-02-12');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Interstellar');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Gladiator');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Memento');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Henry');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Charlie');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Grace');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Eva');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 3, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 4, 4, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 3, '2020-02-28');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 5, '2020-02-21');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 1, '2020-02-24');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 4, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 1, '2020-02-19');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-19');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 4, '2020-02-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-03');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 4, 3, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 1, '2020-02-12');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Dune');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Gladiator');

INSERT INTO Users (user_id, name) VALUES ('1', 'David');

INSERT INTO Users (user_id, name) VALUES ('2', 'Ivy');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-02-10');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '5', '2020-02-24');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '1', '2020-02-08');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Dune');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Gladiator');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Ivy');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-02-10');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 5, '2020-02-24');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 1, '2020-02-08');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Dune');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Gladiator');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Prestige');

INSERT INTO Users (user_id, name) VALUES ('1', 'Henry');

INSERT INTO Users (user_id, name) VALUES ('2', 'David');

INSERT INTO Users (user_id, name) VALUES ('3', 'Charlie');

INSERT INTO Users (user_id, name) VALUES ('4', 'Grace');

INSERT INTO Users (user_id, name) VALUES ('5', 'Eva');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '4', '2020-02-05');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '1', '2020-02-14');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '3', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '4', '5', '2020-02-01');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '1', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '5', '2', '2020-02-14');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '2', '2020-02-10');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '2', '2020-02-07');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '3', '2020-02-13');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '2', '2020-02-04');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '3', '2020-02-18');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '2', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '2', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '2', '2020-02-03');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '3', '2020-02-22');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Dune');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Gladiator');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Prestige');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Henry');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Grace');

INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'Eva');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 4, '2020-02-05');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 1, '2020-02-14');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 3, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 4, 5, '2020-02-01');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 1, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 5, 2, '2020-02-14');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 2, '2020-02-10');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 2, '2020-02-07');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 3, '2020-02-13');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 2, '2020-02-04');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 3, '2020-02-18');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 2, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 2, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 2, '2020-02-03');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 3, '2020-02-22');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Gladiator');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Arrival');

INSERT INTO Movies (movie_id, title) VALUES ('4', 'Tenet');

INSERT INTO Movies (movie_id, title) VALUES ('5', 'Dune');

INSERT INTO Users (user_id, name) VALUES ('1', 'Grace');

INSERT INTO Users (user_id, name) VALUES ('2', 'David');

INSERT INTO Users (user_id, name) VALUES ('3', 'Ivy');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-02-09');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('5', '1', '2', '2020-02-05');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '3', '2020-02-14');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '2', '2020-02-21');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '2', '5', '2020-02-10');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '2', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '2', '2020-02-27');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '4', '2020-02-02');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '2', '2020-02-27');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '2', '2', '2020-02-26');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '3', '2', '2020-02-03');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '2', '2020-02-28');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '2', '5', '2020-02-11');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Gladiator');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Arrival');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (4, 'Tenet');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (5, 'Dune');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Grace');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Ivy');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-02-09');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (5, 1, 2, '2020-02-05');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 3, '2020-02-14');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 2, '2020-02-21');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 2, 5, '2020-02-10');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 2, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 2, '2020-02-27');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 4, '2020-02-02');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 2, '2020-02-27');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 2, 2, '2020-02-26');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 3, 2, '2020-02-03');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 2, '2020-02-28');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 2, 5, '2020-02-11');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Arrival');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Prestige');

INSERT INTO Movies (movie_id, title) VALUES ('4', 'Interstellar');

INSERT INTO Users (user_id, name) VALUES ('1', 'Ivy');

INSERT INTO Users (user_id, name) VALUES ('2', 'David');

INSERT INTO Users (user_id, name) VALUES ('3', 'Henry');

INSERT INTO Users (user_id, name) VALUES ('4', 'Eva');

INSERT INTO Users (user_id, name) VALUES ('5', 'Grace');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '5', '3', '2020-02-19');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '4', '2', '2020-02-11');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '3', '1', '2020-02-07');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '1', '2020-02-08');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '5', '3', '2020-02-03');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '4', '2020-02-06');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-02-09');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '3', '3', '2020-02-26');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '3', '4', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '5', '2020-02-26');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '2', '2020-02-23');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '5', '2', '2020-02-08');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '5', '5', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '3', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '1', '2020-02-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '2', '2020-02-23');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '5', '3', '2020-02-05');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '4', '5', '2020-02-04');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Arrival');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Prestige');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (4, 'Interstellar');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Ivy');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Henry');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Eva');

INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'Grace');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 5, 3, '2020-02-19');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 4, 2, '2020-02-11');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 3, 1, '2020-02-07');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 1, '2020-02-08');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 5, 3, '2020-02-03');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 4, '2020-02-06');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-02-09');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 3, 3, '2020-02-26');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 3, 4, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 5, '2020-02-26');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 2, '2020-02-23');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 5, 2, '2020-02-08');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 5, 5, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 3, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 1, '2020-02-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 2, '2020-02-23');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 5, 3, '2020-02-05');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 4, 5, '2020-02-04');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Tenet');

INSERT INTO Users (user_id, name) VALUES ('1', 'Ivy');

INSERT INTO Users (user_id, name) VALUES ('2', 'Eva');

INSERT INTO Users (user_id, name) VALUES ('3', 'Charlie');

INSERT INTO Users (user_id, name) VALUES ('4', 'Frank');

INSERT INTO Users (user_id, name) VALUES ('5', 'Henry');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '5', '4', '2020-02-08');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-09');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '5', '2020-02-09');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Tenet');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Ivy');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Eva');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Frank');

INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'Henry');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 5, 4, '2020-02-08');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-09');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 5, '2020-02-09');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Tenet');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Interstellar');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('4', 'Dune');

INSERT INTO Movies (movie_id, title) VALUES ('5', 'Prestige');

INSERT INTO Users (user_id, name) VALUES ('1', 'Ivy');

INSERT INTO Users (user_id, name) VALUES ('2', 'Eva');

INSERT INTO Users (user_id, name) VALUES ('3', 'Frank');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '2', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '2', '3', '2020-02-26');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '2', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '3', '3', '2020-02-17');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '3', '2020-02-01');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Tenet');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Interstellar');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (4, 'Dune');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (5, 'Prestige');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Ivy');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Eva');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Frank');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 2, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 2, 3, '2020-02-26');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 2, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 3, 3, '2020-02-17');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 3, '2020-02-01');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Interstellar');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Tenet');

INSERT INTO Users (user_id, name) VALUES ('1', 'Henry');

INSERT INTO Users (user_id, name) VALUES ('2', 'David');

INSERT INTO Users (user_id, name) VALUES ('3', 'Grace');

INSERT INTO Users (user_id, name) VALUES ('4', 'Frank');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '4', '2020-02-07');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '4', '3', '2020-02-24');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '1', '2020-02-20');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '1', '2020-02-20');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '3', '2020-02-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-02-21');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Interstellar');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Tenet');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Henry');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Grace');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Frank');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 4, '2020-02-07');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 4, 3, '2020-02-24');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 1, '2020-02-20');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 1, '2020-02-20');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 3, '2020-02-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-02-21');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Dune');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Prestige');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Gladiator');

INSERT INTO Users (user_id, name) VALUES ('1', 'Eva');

INSERT INTO Users (user_id, name) VALUES ('2', 'Ivy');

INSERT INTO Users (user_id, name) VALUES ('3', 'Henry');

INSERT INTO Users (user_id, name) VALUES ('4', 'David');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '5', '2020-02-02');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '1', '2020-02-21');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '5', '2020-02-17');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '4', '4', '2020-02-18');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '2', '2020-02-02');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '3', '2020-02-28');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '1', '2020-02-07');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-24');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-11');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '1', '2020-02-17');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Dune');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Prestige');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Gladiator');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Eva');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Ivy');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Henry');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'David');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 5, '2020-02-02');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 1, '2020-02-21');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 5, '2020-02-17');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 4, 4, '2020-02-18');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 2, '2020-02-02');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 3, '2020-02-28');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 1, '2020-02-07');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-24');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-11');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 1, '2020-02-17');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Tenet');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Dune');

INSERT INTO Users (user_id, name) VALUES ('1', 'David');

INSERT INTO Users (user_id, name) VALUES ('2', 'Frank');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '4', '2020-02-09');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '1', '2020-02-02');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '3', '2020-02-27');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Tenet');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Dune');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Frank');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 4, '2020-02-09');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 1, '2020-02-02');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 3, '2020-02-27');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Dune');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Arrival');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Gladiator');

INSERT INTO Movies (movie_id, title) VALUES ('4', 'Memento');

INSERT INTO Users (user_id, name) VALUES ('1', 'David');

INSERT INTO Users (user_id, name) VALUES ('2', 'Ivy');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '5', '2020-02-25');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '1', '2', '2020-02-14');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '5', '2020-02-18');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '1', '2', '2020-02-17');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '1', '2020-02-09');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Dune');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Arrival');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Gladiator');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (4, 'Memento');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Ivy');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 5, '2020-02-25');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 1, 2, '2020-02-14');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 5, '2020-02-18');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 1, 2, '2020-02-17');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 1, '2020-02-09');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Gladiator');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Dune');

INSERT INTO Movies (movie_id, title) VALUES ('4', 'Interstellar');

INSERT INTO Users (user_id, name) VALUES ('1', 'Eva');

INSERT INTO Users (user_id, name) VALUES ('2', 'David');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '4', '2020-02-18');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '1', '2020-02-15');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '2', '4', '2020-02-18');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '1', '4', '2020-02-28');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '1', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '1', '3', '2020-02-20');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Gladiator');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Dune');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (4, 'Interstellar');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Eva');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'David');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 4, '2020-02-18');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 1, '2020-02-15');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 2, 4, '2020-02-18');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 1, 4, '2020-02-28');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 1, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 1, 3, '2020-02-20');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Arrival');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Prestige');

INSERT INTO Users (user_id, name) VALUES ('1', 'Charlie');

INSERT INTO Users (user_id, name) VALUES ('2', 'Grace');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '2', '2020-02-27');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '1', '3', '2020-02-28');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '4', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-21');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Arrival');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Prestige');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Charlie');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Grace');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 2, '2020-02-27');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 1, 3, '2020-02-28');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 4, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-21');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Interstellar');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Arrival');

INSERT INTO Movies (movie_id, title) VALUES ('3', 'Memento');

INSERT INTO Movies (movie_id, title) VALUES ('4', 'Tenet');

INSERT INTO Users (user_id, name) VALUES ('1', 'Grace');

INSERT INTO Users (user_id, name) VALUES ('2', 'David');

INSERT INTO Users (user_id, name) VALUES ('3', 'Charlie');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '2', '4', '2020-02-16');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '2', '4', '2020-02-11');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '1', '5', '2020-02-17');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '1', '1', '2020-02-12');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '1', '5', '2020-02-07');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '5', '2020-02-06');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '2', '2020-02-22');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('3', '1', '5', '2020-02-27');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('4', '3', '4', '2020-02-27');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Interstellar');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Arrival');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (3, 'Memento');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (4, 'Tenet');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Grace');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'David');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Charlie');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 2, 4, '2020-02-16');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 2, 4, '2020-02-11');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 1, 5, '2020-02-17');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 1, 1, '2020-02-12');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 1, 5, '2020-02-07');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 5, '2020-02-06');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 2, '2020-02-22');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (3, 1, 5, '2020-02-27');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (4, 3, 4, '2020-02-27');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Movies (movie_id, title) VALUES ('1', 'Tenet');

INSERT INTO Movies (movie_id, title) VALUES ('2', 'Prestige');

INSERT INTO Users (user_id, name) VALUES ('1', 'Ivy');

INSERT INTO Users (user_id, name) VALUES ('2', 'Eva');

INSERT INTO Users (user_id, name) VALUES ('3', 'Charlie');

INSERT INTO Users (user_id, name) VALUES ('4', 'Henry');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '4', '2020-02-26');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '4', '2020-02-19');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '2', '2020-02-02');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '4', '2', '2020-02-21');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '2', '3', '2020-02-20');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '3', '5', '2020-02-11');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('2', '2', '2', '2020-02-28');

INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES ('1', '1', '4', '2020-02-07');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Movies] ([movie_id], [title]) VALUES (1, 'Tenet');

INSERT INTO [Movies] ([movie_id], [title]) VALUES (2, 'Prestige');

INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Ivy');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Eva');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Henry');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 4, '2020-02-26');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 4, '2020-02-19');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 2, '2020-02-02');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 4, 2, '2020-02-21');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 2, 3, '2020-02-20');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 3, 5, '2020-02-11');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (2, 2, 2, '2020-02-28');

INSERT INTO [MovieRating] ([movie_id], [user_id], [rating], [created_at]) VALUES (1, 1, 4, '2020-02-07');
```
