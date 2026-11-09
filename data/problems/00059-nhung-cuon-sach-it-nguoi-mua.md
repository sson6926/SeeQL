---
title: "Những cuốn sách ít người mua"
slug: "nhung-cuon-sach-it-nguoi-mua"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "FILTER"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Books`

| Column Name | Type |
| :--- | :--- |
| book_id | int |
| name | varchar |
| available_from | date |

`book_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã sách, tên sách (`name`) và ngày cuốn sách bắt đầu được mở bán (`available_from`).

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| book_id | int |
| quantity | int |
| dispatch_date | date |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`book_id` là khóa ngoại tham chiếu đến bảng `Books`.  
Mỗi dòng chứa thông tin đơn hàng gồm mã đơn, mã sách, số lượng sách đặt mua (`quantity`) và ngày giao hàng (`dispatch_date`).

Viết giải pháp SQL để tìm tất cả các cuốn sách có **tổng số lượng bán ra ít hơn 10 cuốn** trong vòng 1 năm qua (tính từ ngày `2018-06-23` đến ngày `2019-06-23`).

Loại trừ tất cả các cuốn sách mới mở bán chưa đủ 1 tháng tính đến ngày `2019-06-23` (tức là loại các cuốn sách có `available_from >= '2019-05-23'`).

Trả về bảng kết quả gồm các cột `book_id` và `name` theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Books`:

| book_id | name | available_from |
| :--- | :--- | :--- |
| 1 | Kalila And Demna | 2010-01-01 |
| 2 | 28 Letters | 2012-05-12 |
| 3 | The Hobbit | 2019-06-10 |
| 4 | 13 Reasons Why | 2019-05-01 |
| 5 | The Hunger Games | 2008-09-21 |

Bảng `Orders`:

| order_id | book_id | quantity | dispatch_date |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2 | 2018-07-26 |
| 2 | 1 | 1 | 2018-11-05 |
| 3 | 3 | 8 | 2019-06-11 |
| 4 | 4 | 6 | 2019-06-05 |
| 5 | 4 | 5 | 2019-06-20 |
| 6 | 5 | 9 | 2009-02-02 |
| 7 | 5 | 8 | 2010-04-13 |

#### Kết quả đầu ra (Output):

| book_id | name |
| :--- | :--- |
| 1 | Kalila And Demna |
| 2 | 28 Letters |
| 5 | The Hunger Games |

#### Giải thích:

- Sách 1 mở bán năm 2010 (> 1 tháng), trong 1 năm qua bán được `2 + 1 = 3 < 10` cuốn -> được chọn.
- Sách 2 mở bán năm 2012, không có đơn hàng nào trong năm qua (0 < 10) -> được chọn.
- Sách 3 mở bán ngày `2019-06-10`, chưa đủ 1 tháng tính đến `2019-06-23` -> bị loại.
- Sách 4 mở bán ngày `2019-05-01` (> 1 tháng), nhưng bán được `6 + 5 = 11 >= 10` cuốn -> bị loại.
- Sách 5 mở bán năm 2008, các đơn hàng đều từ năm 2009-2010 (không có đơn hàng trong 1 năm qua, 0 < 10) -> được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT b.book_id, b.name
FROM Books b
LEFT JOIN Orders o ON b.book_id = o.book_id AND o.dispatch_date >= '2018-06-23' AND o.dispatch_date <= '2019-06-23'
WHERE b.available_from < '2019-05-23'
GROUP BY b.book_id, b.name
HAVING COALESCE(SUM(o.quantity), 0) < 10;
```

```sql:solution:mssql
SELECT b.[book_id], b.[name]
FROM [Books] b
LEFT JOIN [Orders] o ON b.[book_id] = o.[book_id] AND o.[dispatch_date] >= '2018-06-23' AND o.[dispatch_date] <= '2019-06-23'
WHERE b.[available_from] < '2019-05-23'
GROUP BY b.[book_id], b.[name]
HAVING COALESCE(SUM(o.[quantity]), 0) < 10;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Books (
    book_id INT,
    name VARCHAR(50),
    available_from DATE
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    book_id INT,
    quantity INT,
    dispatch_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Books')
CREATE TABLE [Books] (
    [book_id] INT,
    [name] VARCHAR(50),
    [available_from] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [book_id] INT,
    [quantity] INT,
    [dispatch_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Kalila And Demna', '2010-01-01');
INSERT INTO Books (book_id, name, available_from) VALUES (2, '28 Letters', '2012-05-12');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'The Hobbit', '2019-06-10');
INSERT INTO Books (book_id, name, available_from) VALUES (4, '13 Reasons Why', '2019-05-01');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'The Hunger Games', '2008-09-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 2, '2018-07-26');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 1, 1, '2018-11-05');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 3, 8, '2019-06-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 4, 6, '2019-06-05');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 4, 5, '2019-06-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 9, '2009-02-02');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 5, 8, '2010-04-13');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Kalila And Demna', '2010-01-01');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, '28 Letters', '2012-05-12');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'The Hobbit', '2019-06-10');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, '13 Reasons Why', '2019-05-01');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'The Hunger Games', '2008-09-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 2, '2018-07-26');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 1, 1, '2018-11-05');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 3, 8, '2019-06-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 4, 6, '2019-06-05');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 4, 5, '2019-06-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 9, '2009-02-02');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 5, 8, '2010-04-13');
```

```testcase:002-sample:sample:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book A', '2015-01-01');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 15, '2019-01-01');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book A', '2015-01-01');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 15, '2019-01-01');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Brand New', '2019-06-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Brand New', '2019-06-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2011-08-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2010-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2014-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2019-01-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 4, 8, '2019-03-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 2, 2, '2018-06-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 3, 5, '2018-01-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 1, 2, '2019-05-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 1, 6, '2018-07-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 1, 8, '2019-09-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 3, 7, '2019-03-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 4, 8, '2019-05-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 2, 3, '2019-09-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 2, 8, '2018-09-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 2, 6, '2018-06-10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2011-08-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2010-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2014-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2019-01-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 4, 8, '2019-03-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 2, 2, '2018-06-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 3, 5, '2018-01-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 1, 2, '2019-05-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 1, 6, '2018-07-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 1, 8, '2019-09-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 3, 7, '2019-03-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 4, 8, '2019-05-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 2, 3, '2019-09-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 2, 8, '2018-09-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 2, 6, '2018-06-10');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2015-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2011-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2019-08-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2011-04-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2019-07-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 4, 8, '2018-05-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 5, 6, '2019-02-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 1, 5, '2019-02-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 2, 4, '2018-08-13');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2015-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2011-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2019-08-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2011-04-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2019-07-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 4, 8, '2018-05-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 5, 6, '2019-02-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 1, 5, '2019-02-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 2, 4, '2018-08-13');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2015-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2015-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2013-02-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 4, '2018-06-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 2, 6, '2019-01-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 1, 4, '2018-01-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 1, 5, '2018-04-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 1, 2, '2018-09-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 1, 4, '2018-08-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 3, 3, '2019-08-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 2, 8, '2018-04-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 1, 7, '2018-03-21');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2015-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2015-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2013-02-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 4, '2018-06-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 2, 6, '2019-01-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 1, 4, '2018-01-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 1, 5, '2018-04-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 1, 2, '2018-09-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 1, 4, '2018-08-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 3, 3, '2019-08-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 2, 8, '2018-04-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 1, 7, '2018-03-21');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2018-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2017-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2012-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2018-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2013-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2014-01-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 4, 5, '2018-06-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 6, 4, '2019-03-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 5, 1, '2019-04-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 6, 8, '2018-01-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 3, 8, '2019-04-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 5, '2019-02-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 1, 4, '2019-04-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 6, 3, '2019-01-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 2, 4, '2018-08-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 6, 1, '2018-09-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 1, 8, '2019-08-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 4, 7, '2019-09-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (13, 4, 7, '2018-06-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (14, 2, 5, '2018-01-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (15, 1, 3, '2018-09-10');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2018-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2017-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2012-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2018-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2013-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2014-01-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 4, 5, '2018-06-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 6, 4, '2019-03-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 5, 1, '2019-04-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 6, 8, '2018-01-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 3, 8, '2019-04-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 5, '2019-02-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 1, 4, '2019-04-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 6, 3, '2019-01-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 2, 4, '2018-08-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 6, 1, '2018-09-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 1, 8, '2019-08-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 4, 7, '2019-09-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (13, 4, 7, '2018-06-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (14, 2, 5, '2018-01-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (15, 1, 3, '2018-09-10');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2016-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2016-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2018-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2015-03-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 2, 7, '2019-08-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 4, 6, '2018-03-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 3, 7, '2019-08-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 1, 7, '2019-07-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 1, 3, '2019-03-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 3, 4, '2018-06-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 1, 6, '2018-09-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 2, 7, '2019-03-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 4, 2, '2018-09-10');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2016-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2016-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2018-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2015-03-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 2, 7, '2019-08-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 4, 6, '2018-03-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 3, 7, '2019-08-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 1, 7, '2019-07-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 1, 3, '2019-03-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 3, 4, '2018-06-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 1, 6, '2018-09-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 2, 7, '2019-03-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 4, 2, '2018-09-10');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2015-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2014-04-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2018-02-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 3, 4, '2018-08-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 2, 5, '2018-02-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 1, 5, '2019-04-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 2, 8, '2019-02-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 3, 7, '2018-08-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 2, 3, '2018-03-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 2, 5, '2019-08-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 2, 2, '2018-01-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 3, 6, '2018-06-13');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2015-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2014-04-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2018-02-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 3, 4, '2018-08-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 2, 5, '2018-02-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 1, 5, '2019-04-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 2, 8, '2019-02-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 3, 7, '2018-08-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 2, 3, '2018-03-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 2, 5, '2019-08-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 2, 2, '2018-01-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 3, 6, '2018-06-13');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2013-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2017-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2012-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2016-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2010-03-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 1, '2018-03-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 4, 3, '2018-03-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 5, 2, '2019-02-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 2, 4, '2018-09-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 5, 8, '2018-08-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 4, '2019-04-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 4, 7, '2019-01-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 5, 3, '2019-05-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 3, 7, '2018-09-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 2, 8, '2019-07-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 4, 6, '2018-07-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 2, 2, '2018-02-14');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2013-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2017-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2012-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2016-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2010-03-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 1, '2018-03-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 4, 3, '2018-03-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 5, 2, '2019-02-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 2, 4, '2018-09-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 5, 8, '2018-08-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 4, '2019-04-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 4, 7, '2019-01-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 5, 3, '2019-05-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 3, 7, '2018-09-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 2, 8, '2019-07-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 4, 6, '2018-07-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 2, 2, '2018-02-14');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2012-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2012-02-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2013-04-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2012-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2013-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2013-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (7, 'Book_7', '2016-02-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 2, 4, '2019-08-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 6, 5, '2019-02-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 4, 6, '2019-07-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 5, 7, '2018-06-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 6, 3, '2019-05-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 4, '2019-03-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 2, 2, '2019-08-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 2, 8, '2018-05-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 4, 8, '2019-05-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 3, 1, '2018-05-24');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2012-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2012-02-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2013-04-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2012-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2013-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2013-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (7, 'Book_7', '2016-02-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 2, 4, '2019-08-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 6, 5, '2019-02-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 4, 6, '2019-07-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 5, 7, '2018-06-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 6, 3, '2019-05-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 4, '2019-03-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 2, 2, '2019-08-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 2, 8, '2018-05-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 4, 8, '2019-05-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 3, 1, '2018-05-24');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2013-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2018-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2019-02-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2014-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2018-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2012-08-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 5, 6, '2018-08-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 6, 2, '2018-02-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 4, 7, '2018-09-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 3, 1, '2019-06-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 2, 5, '2018-04-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 7, '2019-09-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 6, 8, '2018-06-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 6, 7, '2019-09-25');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2013-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2018-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2019-02-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2014-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2018-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2012-08-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 5, 6, '2018-08-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 6, 2, '2018-02-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 4, 7, '2018-09-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 3, 1, '2019-06-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 2, 5, '2018-04-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 7, '2019-09-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 6, 8, '2018-06-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 6, 7, '2019-09-25');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2015-02-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2011-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2019-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2018-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2018-01-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 6, '2018-03-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 3, 2, '2019-07-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 5, 3, '2018-05-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 2, 6, '2018-05-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 4, 3, '2018-01-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 4, '2018-07-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 5, 7, '2019-09-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 4, 7, '2018-06-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 3, 2, '2018-07-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 3, 4, '2018-04-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 5, 4, '2019-05-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 3, 1, '2018-09-18');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2015-02-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2011-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2019-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2018-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2018-01-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 6, '2018-03-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 3, 2, '2019-07-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 5, 3, '2018-05-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 2, 6, '2018-05-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 4, 3, '2018-01-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 4, '2018-07-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 5, 7, '2019-09-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 4, 7, '2018-06-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 3, 2, '2018-07-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 3, 4, '2018-04-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 5, 4, '2019-05-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 3, 1, '2018-09-18');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2016-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2014-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2012-08-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2018-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2016-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2018-04-15');
INSERT INTO Books (book_id, name, available_from) VALUES (7, 'Book_7', '2016-02-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 4, 1, '2018-05-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 2, 6, '2019-07-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 5, 3, '2019-09-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 5, 5, '2019-01-15');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2016-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2014-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2012-08-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2018-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2016-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2018-04-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (7, 'Book_7', '2016-02-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 4, 1, '2018-05-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 2, 6, '2019-07-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 5, 3, '2019-09-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 5, 5, '2019-01-15');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2014-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2015-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2019-03-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 8, '2018-03-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 2, 6, '2018-01-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 1, 2, '2019-07-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 3, 1, '2018-04-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 3, 2, '2018-08-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 2, 5, '2018-09-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 3, 4, '2018-03-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 1, 3, '2018-05-10');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2014-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2015-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2019-03-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 8, '2018-03-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 2, 6, '2018-01-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 1, 2, '2019-07-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 3, 1, '2018-04-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 3, 2, '2018-08-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 2, 5, '2018-09-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 3, 4, '2018-03-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 1, 3, '2018-05-10');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2019-04-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2012-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2018-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2012-01-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 4, 3, '2018-05-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 3, 4, '2018-05-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 3, 7, '2018-07-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 1, 2, '2019-08-19');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2019-04-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2012-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2018-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2012-01-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 4, 3, '2018-05-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 3, 4, '2018-05-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 3, 7, '2018-07-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 1, 2, '2019-08-19');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2015-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2017-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2016-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2019-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2017-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2014-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (7, 'Book_7', '2019-02-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 5, 1, '2018-01-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 3, 1, '2018-04-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 3, 2, '2018-06-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 1, 7, '2018-02-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 6, 8, '2018-03-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 6, 7, '2019-05-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 1, 6, '2019-03-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 5, 6, '2019-06-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 3, 6, '2019-06-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 2, 3, '2018-03-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 3, 1, '2018-09-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 3, 7, '2019-03-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (13, 2, 4, '2018-07-13');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2015-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2017-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2016-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2019-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2017-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2014-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (7, 'Book_7', '2019-02-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 5, 1, '2018-01-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 3, 1, '2018-04-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 3, 2, '2018-06-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 1, 7, '2018-02-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 6, 8, '2018-03-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 6, 7, '2019-05-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 1, 6, '2019-03-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 5, 6, '2019-06-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 3, 6, '2019-06-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 2, 3, '2018-03-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 3, 1, '2018-09-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 3, 7, '2019-03-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (13, 2, 4, '2018-07-13');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2012-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2011-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2017-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2014-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2017-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2015-07-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 7, '2019-01-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 4, 6, '2019-01-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 3, 4, '2019-08-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 6, 7, '2019-07-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 6, 1, '2018-05-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 2, '2018-08-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 6, 5, '2019-09-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 1, 5, '2018-07-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 1, 8, '2019-08-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 6, 6, '2019-03-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 6, 4, '2018-04-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 2, 4, '2019-06-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (13, 1, 8, '2018-08-18');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2012-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2011-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2017-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2014-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2017-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2015-07-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 7, '2019-01-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 4, 6, '2019-01-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 3, 4, '2019-08-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 6, 7, '2019-07-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 6, 1, '2018-05-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 2, '2018-08-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 6, 5, '2019-09-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 1, 5, '2018-07-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 1, 8, '2019-08-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 6, 6, '2019-03-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 6, 4, '2018-04-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 2, 4, '2019-06-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (13, 1, 8, '2018-08-18');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2010-08-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2017-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2010-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2011-04-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 1, 3, '2018-04-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 3, 2, '2018-08-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 2, 6, '2018-09-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 2, 4, '2018-02-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 1, 1, '2018-09-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 4, 2, '2019-07-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 2, 2, '2018-03-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 4, 7, '2019-07-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 2, 6, '2019-07-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 2, 1, '2018-08-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 2, 7, '2019-01-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 2, 8, '2019-04-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (13, 4, 8, '2019-05-17');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (14, 1, 1, '2018-06-21');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2010-08-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2017-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2010-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2011-04-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 1, 3, '2018-04-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 3, 2, '2018-08-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 2, 6, '2018-09-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 2, 4, '2018-02-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 1, 1, '2018-09-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 4, 2, '2019-07-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 2, 2, '2018-03-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 4, 7, '2019-07-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 2, 6, '2019-07-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 2, 1, '2018-08-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 2, 7, '2019-01-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 2, 8, '2019-04-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (13, 4, 8, '2019-05-17');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (14, 1, 1, '2018-06-21');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2010-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2014-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2012-03-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 2, 2, '2018-08-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 3, 7, '2019-09-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 1, 2, '2018-05-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 1, 1, '2018-04-25');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 2, 8, '2018-09-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 1, 2, '2018-09-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 2, 5, '2019-04-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 3, 7, '2019-05-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 3, 2, '2019-05-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 3, 6, '2018-09-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 2, 7, '2019-02-12');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2010-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2014-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2012-03-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 2, 2, '2018-08-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 3, 7, '2019-09-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 1, 2, '2018-05-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 1, 1, '2018-04-25');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 2, 8, '2018-09-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 1, 2, '2018-09-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 2, 5, '2019-04-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 3, 7, '2019-05-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 3, 2, '2019-05-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 3, 6, '2018-09-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 2, 7, '2019-02-12');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2011-04-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2019-04-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2013-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2014-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2019-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2012-03-15');
INSERT INTO Books (book_id, name, available_from) VALUES (7, 'Book_7', '2012-07-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 3, 4, '2018-07-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 5, 2, '2018-03-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 4, 4, '2019-01-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 2, 3, '2019-09-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 1, 5, '2018-09-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 2, 3, '2018-06-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 7, 7, '2019-05-16');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2011-04-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2019-04-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2013-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2014-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2019-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2012-03-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (7, 'Book_7', '2012-07-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 3, 4, '2018-07-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 5, 2, '2018-03-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 4, 4, '2019-01-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 2, 3, '2019-09-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 1, 5, '2018-09-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 2, 3, '2018-06-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 7, 7, '2019-05-16');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2019-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2015-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2013-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2013-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2013-07-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 2, 5, '2018-01-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 1, 8, '2018-03-12');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 5, 2, '2018-09-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 4, 2, '2018-05-16');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 5, 2, '2018-05-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 5, 1, '2019-06-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 2, 8, '2019-01-11');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 5, 2, '2019-07-13');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 5, 4, '2019-02-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 1, 3, '2018-03-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 4, 1, '2018-06-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 4, 3, '2019-06-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (13, 1, 3, '2019-04-16');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2019-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2015-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2013-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2013-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2013-07-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 2, 5, '2018-01-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 1, 8, '2018-03-12');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 5, 2, '2018-09-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 4, 2, '2018-05-16');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 5, 2, '2018-05-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 5, 1, '2019-06-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 2, 8, '2019-01-11');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 5, 2, '2019-07-13');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 5, 4, '2019-02-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 1, 3, '2018-03-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 4, 1, '2018-06-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 4, 3, '2019-06-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (13, 1, 3, '2019-04-16');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2010-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2011-06-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2010-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (4, 'Book_4', '2018-07-15');
INSERT INTO Books (book_id, name, available_from) VALUES (5, 'Book_5', '2017-05-15');
INSERT INTO Books (book_id, name, available_from) VALUES (6, 'Book_6', '2018-09-15');
INSERT INTO Books (book_id, name, available_from) VALUES (7, 'Book_7', '2012-04-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 4, 4, '2019-05-24');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 5, 8, '2019-09-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 6, 6, '2019-07-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 5, 1, '2019-01-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 6, 1, '2019-06-23');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 4, 1, '2018-05-11');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2010-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2011-06-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2010-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (4, 'Book_4', '2018-07-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (5, 'Book_5', '2017-05-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (6, 'Book_6', '2018-09-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (7, 'Book_7', '2012-04-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 4, 4, '2019-05-24');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 5, 8, '2019-09-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 6, 6, '2019-07-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 5, 1, '2019-01-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 6, 1, '2019-06-23');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 4, 1, '2018-05-11');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Books (book_id, name, available_from) VALUES (1, 'Book_1', '2013-02-15');
INSERT INTO Books (book_id, name, available_from) VALUES (2, 'Book_2', '2012-01-15');
INSERT INTO Books (book_id, name, available_from) VALUES (3, 'Book_3', '2019-08-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (1, 3, 6, '2018-06-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (2, 2, 8, '2018-07-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (3, 2, 2, '2019-02-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (4, 1, 8, '2019-07-10');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (5, 1, 8, '2018-06-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (6, 2, 2, '2019-03-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (7, 1, 5, '2018-07-15');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (8, 1, 2, '2018-05-19');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (9, 2, 1, '2018-02-20');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (10, 3, 3, '2019-05-22');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (11, 2, 6, '2019-06-14');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (12, 3, 2, '2019-01-18');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (13, 3, 3, '2018-04-21');
INSERT INTO Orders (order_id, book_id, quantity, dispatch_date) VALUES (14, 3, 4, '2019-03-12');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (1, 'Book_1', '2013-02-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (2, 'Book_2', '2012-01-15');
INSERT INTO [Books] ([book_id], [name], [available_from]) VALUES (3, 'Book_3', '2019-08-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (1, 3, 6, '2018-06-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (2, 2, 8, '2018-07-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (3, 2, 2, '2019-02-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (4, 1, 8, '2019-07-10');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (5, 1, 8, '2018-06-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (6, 2, 2, '2019-03-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (7, 1, 5, '2018-07-15');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (8, 1, 2, '2018-05-19');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (9, 2, 1, '2018-02-20');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (10, 3, 3, '2019-05-22');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (11, 2, 6, '2019-06-14');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (12, 3, 2, '2019-01-18');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (13, 3, 3, '2018-04-21');
INSERT INTO [Orders] ([order_id], [book_id], [quantity], [dispatch_date]) VALUES (14, 3, 4, '2019-03-12');
```
