---
title: "Lượt xem bài viết I"
slug: "luot-xem-bai-viet-i"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["FILTERING", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Views`

| Column Name | Type |
| :--- | :--- |
| article_id | int |
| author_id | int |
| viewer_id | int |
| view_date | date |

Bảng này không có khóa chính và có thể chứa các dòng trùng lặp.  
Mỗi dòng trong bảng ghi lại thông tin một người xem (`viewer_id`) đã xem một bài viết (`article_id`) do tác giả (`author_id`) sáng tác vào ngày `view_date`.  
Lưu ý: Nếu `author_id` bằng `viewer_id`, điều đó có nghĩa là tác giả đang tự xem bài viết của chính mình.

Viết truy vấn SQL để tìm tất cả các tác giả (`id`) đã xem ít nhất một bài viết do chính họ viết.

Trả về bảng kết quả được sắp xếp theo `id` theo **thứ tự tăng dần**, loại bỏ các giá trị trùng lặp.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Views`:

| article_id | author_id | viewer_id | view_date |
| :--- | :--- | :--- | :--- |
| 1 | 3 | 5 | 2019-08-01 |
| 1 | 3 | 6 | 2019-08-02 |
| 2 | 7 | 7 | 2019-08-01 |
| 2 | 7 | 6 | 2019-08-02 |
| 4 | 7 | 1 | 2019-07-22 |
| 3 | 4 | 4 | 2019-07-21 |
| 3 | 4 | 4 | 2019-07-21 |

#### Kết quả đầu ra (Output):

| id |
| :--- |
| 4 |
| 7 |

#### Giải thích:

- Tác giả 4 đã tự xem bài viết số 3 của mình vào ngày `2019-07-21`.
- Tác giả 7 đã tự xem bài viết số 2 của mình vào ngày `2019-08-01`.
- Tác giả 3 không tự xem bài viết nào của mình.
- Kết quả được sắp xếp tăng dần: 4, 7.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT author_id AS id
FROM Views
WHERE author_id = viewer_id
ORDER BY id ASC;
```

```sql:solution:mssql
SELECT DISTINCT [author_id] AS [id]
FROM [Views]
WHERE [author_id] = [viewer_id]
ORDER BY [id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Views (
    article_id INT,
    author_id INT,
    viewer_id INT,
    view_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Views')
CREATE TABLE [Views] (
    [article_id] INT,
    [author_id] INT,
    [viewer_id] INT,
    [view_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '5', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '7', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('4', '7', '1', '2019-07-22');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 7, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 7, 1, '2019-07-22');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 4, '2019-07-21');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 4, '2019-07-21');
```

```testcase:002-sample:sample:mysql
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '5', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '5', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '7', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '7', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('4', '7', '1', '2019-07-22');
insert into Views (article_id, author_id, viewer_id, view_date) values ('4', '7', '1', '2019-07-22');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 7, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 7, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 7, 1, '2019-07-22');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 7, 1, '2019-07-22');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 4, '2019-07-21');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 4, '2019-07-21');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 4, '2019-07-21');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 4, '2019-07-21');
```

```testcase:003-hidden:hidden:mysql
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '5', '2019-08-01');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 5, '2019-08-01');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 10, 20, '2019-08-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 10, 20, '2019-08-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 6, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 2, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 5, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 8, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 8, 8, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 10, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 9, 9, '2019-08-03');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 6, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 2, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 5, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 8, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 8, 8, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 10, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 9, 9, '2019-08-03');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 8, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 7, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 9, 9, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 7, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 6, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 9, 7, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 4, '2019-08-06');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 8, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 7, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 9, 9, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 7, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 6, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 9, 7, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 4, '2019-08-06');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 9, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 4, 7, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 7, 10, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 7, 9, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 8, 5, '2019-08-05');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 9, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 4, 7, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 7, 10, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 7, 9, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 8, 5, '2019-08-05');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 3, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 6, 6, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 7, 7, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 1, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 6, 5, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 4, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 8, 8, '2019-08-07');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 3, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 6, 6, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 7, 7, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 1, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 6, 5, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 4, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 8, 8, '2019-08-07');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 4, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 7, 9, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 8, 8, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 6, 6, '2019-08-04');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 4, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 7, 9, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 8, 8, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 6, 6, '2019-08-04');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 3, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 5, 5, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 7, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 1, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 1, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 4, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 7, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 9, 8, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 1, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 9, 1, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 4, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 8, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 8, 8, '2019-08-08');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 3, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 5, 5, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 7, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 1, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 1, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 4, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 7, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 9, 8, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 1, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 9, 1, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 4, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 8, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 8, 8, '2019-08-08');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 10, 10, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 1, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 7, 7, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 5, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 9, 9, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 1, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 8, 10, '2019-08-07');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 10, 10, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 1, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 7, 7, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 5, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 9, 9, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 1, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 8, 10, '2019-08-07');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 7, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 10, 10, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 9, 10, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 7, 7, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 1, 7, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 10, 10, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 8, 9, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 7, 7, '2019-08-01');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 7, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 10, 10, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 9, 10, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 7, 7, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 1, 7, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 10, 10, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 8, 9, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 7, 7, '2019-08-01');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 1, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 7, 6, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 5, 7, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 7, 7, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 2, 2, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 10, 10, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 8, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 4, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 7, 9, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 7, 7, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 7, 7, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 9, 9, '2019-08-02');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 1, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 7, 6, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 5, 7, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 7, 7, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 2, 2, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 10, 10, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 8, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 4, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 7, 9, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 7, 7, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 7, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 9, 9, '2019-08-02');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 8, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 8, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 3, 10, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 9, 5, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 4, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 9, 10, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 8, 10, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 2, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 6, 4, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 3, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 1, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 5, '2019-08-09');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 8, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 8, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 3, 10, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 9, 5, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 4, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 9, 10, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 8, 10, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 2, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 6, 4, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 3, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 1, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 5, '2019-08-09');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 6, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 10, 10, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 9, 3, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 4, 4, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 9, 7, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 8, 8, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 6, 2, '2019-08-05');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 6, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 10, 10, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 9, 3, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 4, 4, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 9, 7, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 8, 8, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 6, 2, '2019-08-05');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 6, 2, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 2, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 2, 2, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 6, 6, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 4, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 8, 8, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 8, 8, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 10, 10, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 4, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 8, 5, '2019-08-02');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 6, 2, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 2, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 2, 2, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 6, 6, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 4, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 8, 8, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 8, 8, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 10, 10, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 4, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 8, 5, '2019-08-02');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 8, 8, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 8, 8, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 2, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 6, 6, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 9, 9, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 10, 10, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 6, 6, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 2, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 4, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 1, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 8, 3, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 7, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 7, 7, '2019-08-05');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 8, 8, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 8, 8, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 2, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 6, 6, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 9, 9, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 10, 10, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 6, 6, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 2, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 4, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 1, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 8, 3, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 7, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 7, 7, '2019-08-05');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 9, 9, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 9, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 2, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 9, 9, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 6, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 8, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 7, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 5, 3, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 5, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 7, 8, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 7, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 4, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 10, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 9, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 8, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 2, 10, '2019-08-08');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 9, 9, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 9, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 2, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 9, 9, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 6, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 8, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 7, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 5, 3, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 5, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 7, 8, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 7, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 4, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 10, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 9, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 8, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 2, 10, '2019-08-08');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 8, 2, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 5, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 7, 7, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 5, 7, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 6, 5, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 6, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 10, 7, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 6, 4, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 4, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 7, 2, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 2, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 3, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 7, '2019-08-09');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 8, 2, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 5, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 7, 7, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 5, 7, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 6, 5, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 6, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 10, 7, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 6, 4, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 4, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 7, 2, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 2, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 3, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 7, '2019-08-09');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 2, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 6, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 8, 9, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 4, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 6, 6, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 1, 1, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 6, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 6, 10, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 10, 10, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 7, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 10, 10, '2019-08-08');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 2, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 6, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 8, 9, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 4, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 6, 6, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 1, 1, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 6, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 6, 10, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 10, 10, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 7, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 10, 10, '2019-08-08');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 9, 9, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 9, 8, '2019-08-05');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 10, '2019-08-07');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 8, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 10, 8, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 4, 4, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 4, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 10, 1, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 8, 8, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 8, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 9, 9, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 6, 2, '2019-08-08');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 9, 9, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 9, 8, '2019-08-05');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 10, '2019-08-07');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 8, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 10, 8, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 4, 4, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 4, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 10, 1, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 8, 8, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 8, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 9, 9, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 6, 2, '2019-08-08');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 1, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 8, 4, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 5, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 9, 9, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 2, 8, '2019-08-08');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 1, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 8, 4, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 5, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 9, 9, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 2, 8, '2019-08-08');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 5, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (8, 5, 5, '2019-08-06');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 9, 1, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 6, 7, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 10, 10, '2019-08-05');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 5, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (8, 5, 5, '2019-08-06');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 9, 1, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 6, 7, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 10, 10, '2019-08-05');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 8, 8, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 7, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 9, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 8, 7, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 9, 9, '2019-08-09');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (6, 8, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 2, '2019-08-08');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 10, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (7, 1, 5, '2019-08-03');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 8, 8, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 7, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 9, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 8, 7, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 9, 9, '2019-08-09');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (6, 8, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 2, '2019-08-08');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 10, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (7, 1, 5, '2019-08-03');
```