---
title: "Nhóm các sản phẩm đã bán theo ngày"
slug: "nhom-cac-san-pham-da-ban-theo-ngay"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "STRING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Activities`

| Column Name | Type |
| :--- | :--- |
| sell_date | date |
| product | varchar |

Bảng này không có khóa chính (cột có giá trị duy nhất) và có thể chứa các dòng trùng lặp.  
Mỗi dòng trong bảng này chứa tên của sản phẩm và ngày sản phẩm đó được bán trên thị trường.

Viết giải pháp SQL để tìm số lượng các sản phẩm khác nhau đã bán (`num_sold`) và danh sách tên các sản phẩm đó (`products`) cho từng ngày bán `sell_date`.

Tên các sản phẩm được bán trong cùng một ngày phải được sắp xếp theo thứ tự bảng chữ cái (lexicographically) và ngăn cách nhau bởi dấu phẩy `','`.

Trả về bảng kết quả được sắp xếp theo `sell_date` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Activities`:

| sell_date | product |
| :--- | :--- |
| 2020-05-30 | Headphone |
| 2020-06-01 | Pencil |
| 2020-06-02 | Mask |
| 2020-05-30 | Basketball |
| 2020-06-01 | Bible |
| 2020-06-02 | Mask |
| 2020-05-30 | T-Shirt |

#### Kết quả đầu ra (Output):

| sell_date | num_sold | products |
| :--- | :--- | :--- |
| 2020-05-30 | 3 | Basketball,Headphone,T-Shirt |
| 2020-06-01 | 2 | Bible,Pencil |
| 2020-06-02 | 1 | Mask |

#### Giải thích:

- Ngày 2020-05-30: Có 3 sản phẩm khác nhau được bán (Basketball, Headphone, T-Shirt). Sắp xếp theo bảng chữ cái: Basketball,Headphone,T-Shirt.
- Ngày 2020-06-01: Có 2 sản phẩm (Bible, Pencil) -> Bible,Pencil.
- Ngày 2020-06-02: Sản phẩm 'Mask' được bán 2 lần nhưng chỉ tính là 1 sản phẩm khác nhau -> Mask.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    sell_date,
    COUNT(DISTINCT product) AS num_sold,
    GROUP_CONCAT(DISTINCT product ORDER BY product ASC SEPARATOR ',') AS products
FROM Activities
GROUP BY sell_date
ORDER BY sell_date ASC;
```

```sql:solution:mssql
WITH DistinctActivities AS (
    SELECT DISTINCT [sell_date], [product]
    FROM [Activities]
)
SELECT
    [sell_date],
    COUNT(*) AS num_sold,
    STRING_AGG([product], ',') WITHIN GROUP (ORDER BY [product] ASC) AS products
FROM DistinctActivities
GROUP BY [sell_date]
ORDER BY [sell_date] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Activities (
    sell_date DATE,
    product VARCHAR(20)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Activities')
CREATE TABLE [Activities] (
    [sell_date] DATE,
    [product] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'Headphone');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-01', 'Pencil');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-02', 'Mask');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'Basketball');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-01', 'Bible');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-02', 'Mask');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'T-Shirt');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'Headphone');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-01', 'Pencil');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-02', 'Mask');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'Basketball');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-01', 'Bible');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-02', 'Mask');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'T-Shirt');
```

```testcase:002-sample:sample:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'Headphone');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'Headphone');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-01', 'Pencil');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-01', 'Pencil');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-02', 'Mask');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-02', 'Mask');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'Basketball');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'Basketball');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-01', 'Bible');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-01', 'Bible');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-02', 'Mask');

INSERT INTO Activities (sell_date, product) VALUES ('2020-06-02', 'Mask');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'T-Shirt');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'T-Shirt');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'Headphone');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'Headphone');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-01', 'Pencil');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-01', 'Pencil');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-02', 'Mask');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-02', 'Mask');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'Basketball');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'Basketball');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-01', 'Bible');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-01', 'Bible');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-02', 'Mask');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-06-02', 'Mask');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'T-Shirt');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'T-Shirt');
```

```testcase:003-sample:sample:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-30', 'Headphone');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-30', 'Headphone');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-01-01', 'Apple');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-01-01', 'Apple');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-01-01', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-01-01', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-01-01', 'Apple');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-01-01', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-01-01', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-01-01', 'Apple');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-02-01', 'Zebra');

INSERT INTO Activities (sell_date, product) VALUES ('2020-02-01', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-02-01', 'Mango');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-02-01', 'Zebra');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-02-01', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-02-01', 'Mango');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-03-01', 'Pen');

INSERT INTO Activities (sell_date, product) VALUES ('2020-03-02', 'Pen');

INSERT INTO Activities (sell_date, product) VALUES ('2020-03-03', 'Pen');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-03-01', 'Pen');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-03-02', 'Pen');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-03-03', 'Pen');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-04-01', 'P1');

INSERT INTO Activities (sell_date, product) VALUES ('2020-04-01', 'P2');

INSERT INTO Activities (sell_date, product) VALUES ('2020-04-01', 'P3');

INSERT INTO Activities (sell_date, product) VALUES ('2020-04-01', 'P4');

INSERT INTO Activities (sell_date, product) VALUES ('2020-04-01', 'P5');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-04-01', 'P1');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-04-01', 'P2');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-04-01', 'P3');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-04-01', 'P4');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-04-01', 'P5');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Grape');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Grape');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Grape');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Grape');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Kiwi');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Kiwi');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Cherry');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Cherry');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Banana');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Banana');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Fig');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Fig');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Honeydew');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Honeydew');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Honeydew');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Honeydew');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Fig');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Fig');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Apple');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Apple');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Grape');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Grape');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Elderberry');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Elderberry');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Elderberry');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Elderberry');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Grape');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Cherry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Grape');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Grape');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Cherry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Grape');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Banana');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-06', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-03', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-05', 'Date');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-07', 'Apple');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Elderberry');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Grape');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Banana');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-06', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-03', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-05', 'Date');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-07', 'Apple');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Elderberry');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Grape');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-02', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-10', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-08', 'Honeydew');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-09', 'Lemon');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-04', 'Kiwi');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Fig');

INSERT INTO Activities (sell_date, product) VALUES ('2020-05-01', 'Grape');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-02', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-10', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-08', 'Honeydew');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-09', 'Lemon');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-04', 'Kiwi');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Fig');

INSERT INTO [Activities] ([sell_date], [product]) VALUES ('2020-05-01', 'Grape');
```
