---
title: "Các bộ phim không nhàm chán"
slug: "cac-bo-phim-khong-nham-chan"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Filter", "Order By"]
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
Mỗi dòng chứa thông tin về tên của một bộ phim, thể loại hoặc mô tả, cùng với điểm đánh giá của bộ phim đó. `rating` là số thực có hai chữ số thập phân nằm trong khoảng từ 0 đến 10.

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
WHERE id % 2 = 1 AND description != 'boring'
ORDER BY rating DESC;
```

```sql:solution:mssql
SELECT [id], [movie], [description], [rating]
FROM [Cinema]
WHERE [id] % 2 = 1 AND [description] != 'boring'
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
INSERT INTO Cinema (id, movie, description, rating) VALUES ('1', 'War', 'great 3D', '8.9');
INSERT INTO Cinema (id, movie, description, rating) VALUES ('2', 'Science', 'fiction', '8.5');
INSERT INTO Cinema (id, movie, description, rating) VALUES ('3', 'irish', 'boring', '6.2');
INSERT INTO Cinema (id, movie, description, rating) VALUES ('4', 'Ice song', 'Fantacy', '8.6');
INSERT INTO Cinema (id, movie, description, rating) VALUES ('5', 'House card', 'Interesting', '9.1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'War', 'great 3D', 8.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Science', 'fiction', 8.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'irish', 'boring', 6.2);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (4, 'Ice song', 'Fantacy', 8.6);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (5, 'House card', 'Interesting', 9.1);
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Cinema (id, movie, description, rating) VALUES ('1', 'War', 'great 3D', '8.9');
INSERT INTO Cinema (id, movie, description, rating) VALUES ('2', 'Science', 'fiction', '8.5');
INSERT INTO Cinema (id, movie, description, rating) VALUES ('3', 'irish', 'boring', '6.2');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (1, 'War', 'great 3D', 8.9);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (2, 'Science', 'fiction', 8.5);
INSERT INTO [Cinema] ([id], [movie], [description], [rating]) VALUES (3, 'irish', 'boring', 6.2);
```
