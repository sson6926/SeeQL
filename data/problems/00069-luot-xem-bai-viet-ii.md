---
title: "Lượt xem bài viết II"
slug: "luot-xem-bai-viet-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "FILTERING"]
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
Mỗi dòng trong bảng ghi nhận thông tin về một người xem (`viewer_id`) đã xem một bài viết (`article_id`) do tác giả (`author_id`) viết vào ngày `view_date`.  
Lưu ý: Nếu `author_id` bằng `viewer_id`, điều đó thể hiện họ tự xem bài viết của chính mình.

Viết truy vấn SQL để tìm tất cả những người (`id`) đã xem **nhiều hơn một bài viết khác nhau** trong cùng một ngày.

Trả về bảng kết quả được sắp xếp theo `id` theo **thứ tự tăng dần**, loại bỏ các giá trị trùng lặp.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Views`:

| article_id | author_id | viewer_id | view_date |
| :--- | :--- | :--- | :--- |
| 1 | 3 | 5 | 2019-08-01 |
| 3 | 4 | 5 | 2019-08-01 |
| 1 | 3 | 6 | 2019-08-02 |
| 2 | 7 | 7 | 2019-08-01 |
| 2 | 7 | 6 | 2019-08-02 |
| 4 | 7 | 1 | 2019-07-22 |
| 3 | 4 | 4 | 2019-07-21 |
| 3 | 4 | 4 | 2019-07-21 |

#### Kết quả đầu ra (Output):

| id |
| :--- |
| 5 |
| 6 |

#### Giải thích:

- Người xem 5 đã xem 2 bài viết khác nhau (bài 1 và bài 3) trong cùng ngày `2019-08-01`.
- Người xem 6 đã xem 2 bài viết khác nhau (bài 1 và bài 2) trong cùng ngày `2019-08-02`.
- Người xem 4 xem bài 3 hai lần trong ngày `2019-07-21`, nhưng đây chỉ là 1 bài viết duy nhất nên không thỏa mãn điều kiện xem nhiều hơn một bài viết khác nhau.
- Kết quả được sắp xếp tăng dần: 5, 6.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT viewer_id AS id
FROM Views
GROUP BY viewer_id, view_date
HAVING COUNT(DISTINCT article_id) > 1
ORDER BY id ASC;
```

```sql:solution:mssql
SELECT DISTINCT [viewer_id] AS [id]
FROM [Views]
GROUP BY [viewer_id], [view_date]
HAVING COUNT(DISTINCT [article_id]) > 1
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
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '5', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('1', '3', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '7', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('2', '7', '6', '2019-08-02');
insert into Views (article_id, author_id, viewer_id, view_date) values ('4', '7', '1', '2019-07-22');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '4', '2019-07-21');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 5, '2019-08-01');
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
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '5', '2019-08-01');
insert into Views (article_id, author_id, viewer_id, view_date) values ('3', '4', '5', '2019-08-01');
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
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 5, '2019-08-01');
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
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 5, '2019-08-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 5, '2019-08-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 2, '2019-08-02');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 2, '2019-08-02');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 5, '2019-08-03');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 5, '2019-08-03');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 3, '2019-08-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 3, '2019-08-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 1, '2019-08-04');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 1, '2019-08-04');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 1, '2019-08-03');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 1, '2019-08-03');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 4, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 1, '2019-08-01');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 4, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 1, '2019-08-01');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 5, '2019-08-04');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 5, '2019-08-04');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 5, '2019-08-03');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 5, '2019-08-03');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 3, '2019-08-03');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 3, '2019-08-03');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 4, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 5, '2019-08-04');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 4, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 5, '2019-08-04');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 3, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 3, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 3, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 3, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 4, '2019-08-02');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 3, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 3, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 3, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 3, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 4, '2019-08-02');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 4, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 5, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 6, '2019-08-03');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 4, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 5, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 6, '2019-08-03');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 4, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 1, '2019-08-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 4, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 1, '2019-08-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 4, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 3, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 2, '2019-08-01');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 4, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 3, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 2, '2019-08-01');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 4, '2019-08-03');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 4, '2019-08-03');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 2, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 3, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 6, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 5, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 5, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 1, '2019-08-02');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 2, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 3, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 6, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 5, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 5, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 1, '2019-08-02');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 4, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 3, 4, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 5, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 5, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 2, 1, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 5, '2019-08-02');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 4, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 3, 4, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 5, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 5, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 2, 1, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 5, '2019-08-02');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 3, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 6, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 3, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 2, 6, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 1, 1, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 4, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 5, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 2, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 4, 3, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 5, 1, '2019-08-03');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 3, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 6, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 3, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 2, 6, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 1, 1, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 4, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 5, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 2, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 4, 3, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 5, 1, '2019-08-03');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (3, 5, 5, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 1, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 2, 2, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (2, 1, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 5, '2019-08-04');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (3, 5, 5, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 1, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 2, 2, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (2, 1, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 5, '2019-08-04');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 3, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 4, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 1, 3, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 1, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 1, 6, '2019-08-01');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 4, 3, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 1, 2, '2019-08-02');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (1, 3, 4, '2019-08-03');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (5, 4, 2, '2019-08-04');
INSERT INTO Views (article_id, author_id, viewer_id, view_date) VALUES (4, 2, 1, '2019-08-02');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 3, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 4, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 1, 3, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 1, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 1, 6, '2019-08-01');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 4, 3, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 1, 2, '2019-08-02');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (1, 3, 4, '2019-08-03');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (5, 4, 2, '2019-08-04');
INSERT INTO [Views] ([article_id], [author_id], [viewer_id], [view_date]) VALUES (4, 2, 1, '2019-08-02');
```