---
title: "Chuẩn hóa định dạng tên sản phẩm"
slug: "chuan-hoa-dinh-dang-ten-san-pham"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING FUNCTION", "GROUP BY", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Sales`

| Column Name | Type |
| :--- | :--- |
| sale_id | int |
| product_name | varchar |
| sale_date | date |

`sale_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa tên sản phẩm và ngày bán ra của sản phẩm đó.

Do bảng `Sales` được nhập liệu thủ công trong năm 2000, nên tên sản phẩm `product_name` có thể chứa các khoảng trắng thừa ở đầu hoặc cuối và không đồng nhất về chữ hoa, chữ thường.

Viết giải pháp SQL để:
1. Chuẩn hóa `product_name` sao cho không còn khoảng trắng thừa ở đầu/cuối và toàn bộ được chuyển thành chữ thường (`lowercase`).
2. Định dạng ngày bán `sale_date` theo định dạng `YYYY-MM`.
3. Đếm tổng số lượng đã bán (`total`) của từng sản phẩm trong mỗi tháng.

Trả về bảng kết quả được sắp xếp theo `product_name` **tăng dần**, nếu cùng tên sản phẩm thì sắp xếp theo `sale_date` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Sales`:

| sale_id | product_name | sale_date |
| :--- | :--- | :--- |
| 1 | LCPHONE | 2000-01-16 |
| 2 | LCPhone | 2000-01-17 |
| 3 | LcPhOnE | 2000-02-18 |
| 4 | LCKeyCHAiN | 2000-02-19 |
| 5 | LCKeyChain | 2000-02-28 |
| 6 | Matryoshka | 2000-03-31 |

#### Kết quả đầu ra (Output):

| product_name | sale_date | total |
| :--- | :--- | :--- |
| lckeychain | 2000-02 | 2 |
| lcphone | 2000-01 | 2 |
| lcphone | 2000-02 | 1 |
| matryoshka | 2000-03 | 1 |

#### Giải thích:

- Vào tháng 2000-01, sản phẩm `lcphone` được bán 2 lần (dòng 1 và dòng 2).
- Vào tháng 2000-02, sản phẩm `lcphone` được bán 1 lần (dòng 3), sản phẩm `lckeychain` được bán 2 lần (dòng 4 và dòng 5).
- Vào tháng 2000-03, sản phẩm `matryoshka` được bán 1 lần (dòng 6).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    LOWER(TRIM(product_name)) AS product_name,
    DATE_FORMAT(sale_date, '%Y-%m') AS sale_date,
    COUNT(*) AS total
FROM Sales
GROUP BY LOWER(TRIM(product_name)), DATE_FORMAT(sale_date, '%Y-%m')
ORDER BY product_name ASC, sale_date ASC;
```

```sql:solution:mssql
SELECT
    LOWER(TRIM([product_name])) AS product_name,
    FORMAT([sale_date], 'yyyy-MM') AS sale_date,
    COUNT(*) AS total
FROM [Sales]
GROUP BY LOWER(TRIM([product_name])), FORMAT([sale_date], 'yyyy-MM')
ORDER BY [product_name] ASC, [sale_date] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Sales (
    sale_id INT,
    product_name VARCHAR(50),
    sale_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sales')
CREATE TABLE [Sales] (
    [sale_id] INT,
    [product_name] VARCHAR(50),
    [sale_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Sales (sale_id, product_name, sale_date) values ('1', 'LCPHONE', '2000-01-16');

insert into Sales (sale_id, product_name, sale_date) values ('2', 'LCPhone', '2000-01-17');

insert into Sales (sale_id, product_name, sale_date) values ('3', 'LcPhOnE', '2000-02-18');

insert into Sales (sale_id, product_name, sale_date) values ('4', 'LCKeyCHAiN', '2000-02-19');

insert into Sales (sale_id, product_name, sale_date) values ('5', 'LCKeyChain', '2000-02-28');

insert into Sales (sale_id, product_name, sale_date) values ('6', 'Matryoshka', '2000-03-31');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('1', 'LCPHONE', '2000-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('2', 'LCPhone', '2000-01-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('3', 'LcPhOnE', '2000-02-18');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('4', 'LCKeyCHAiN', '2000-02-19');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('5', 'LCKeyChain', '2000-02-28');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('6', 'Matryoshka', '2000-03-31');
```

```testcase:002-sample:sample:mysql
insert into Sales (sale_id, product_name, sale_date) values ('1', 'LCPHONE', '2000-01-16');

insert into Sales (sale_id, product_name, sale_date) values ('1', 'LCPHONE', '2000-01-16');

insert into Sales (sale_id, product_name, sale_date) values ('2', 'LCPhone', '2000-01-17');

insert into Sales (sale_id, product_name, sale_date) values ('2', 'LCPhone', '2000-01-17');

insert into Sales (sale_id, product_name, sale_date) values ('3', 'LcPhOnE', '2000-02-18');

insert into Sales (sale_id, product_name, sale_date) values ('3', 'LcPhOnE', '2000-02-18');

insert into Sales (sale_id, product_name, sale_date) values ('4', 'LCKeyCHAiN', '2000-02-19');

insert into Sales (sale_id, product_name, sale_date) values ('4', 'LCKeyCHAiN', '2000-02-19');

insert into Sales (sale_id, product_name, sale_date) values ('5', 'LCKeyChain', '2000-02-28');

insert into Sales (sale_id, product_name, sale_date) values ('5', 'LCKeyChain', '2000-02-28');

insert into Sales (sale_id, product_name, sale_date) values ('6', 'Matryoshka', '2000-03-31');

insert into Sales (sale_id, product_name, sale_date) values ('6', 'Matryoshka', '2000-03-31');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('1', 'LCPHONE', '2000-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('1', 'LCPHONE', '2000-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('2', 'LCPhone', '2000-01-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('2', 'LCPhone', '2000-01-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('3', 'LcPhOnE', '2000-02-18');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('3', 'LcPhOnE', '2000-02-18');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('4', 'LCKeyCHAiN', '2000-02-19');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('4', 'LCKeyCHAiN', '2000-02-19');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('5', 'LCKeyChain', '2000-02-28');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('5', 'LCKeyChain', '2000-02-28');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('6', 'Matryoshka', '2000-03-31');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('6', 'Matryoshka', '2000-03-31');
```

```testcase:003-sample:sample:mysql
insert into Sales (sale_id, product_name, sale_date) values ('1', 'LCPHONE', '2000-01-16');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES ('1', 'LCPHONE', '2000-01-16');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, '  apple  ', '2020-01-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, '  apple  ', '2020-01-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'APPLE', '2020-01-01');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'apple', '2020-01-15');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'APPLE', '2020-01-01');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'apple', '2020-01-15');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, '  Banana', '2020-02-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'BANANA  ', '2020-02-20');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, 'baNaNa', '2020-02-28');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, '  Banana', '2020-02-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'BANANA  ', '2020-02-20');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, 'baNaNa', '2020-02-28');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'itemA', '2020-01-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'itemA', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, 'itemA', '2020-03-05');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'itemA', '2020-01-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'itemA', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, 'itemA', '2020-03-05');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, '  LC_PHONE  ', '2000-01-01');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'lc_phone', '2000-01-02');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, '  LC_PHONE  ', '2000-01-01');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'lc_phone', '2000-01-02');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'KEYBOARD', '2019-12-31');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'keyboard', '2020-01-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'KEYBOARD', '2019-12-31');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'keyboard', '2020-01-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'Mouse', '2020-05-15');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'Mouse', '2020-05-15');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, '  PROD_1 ', '2020-07-01');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, '  PROD_2 ', '2020-07-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, '  PROD_3 ', '2020-07-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, '  PROD_4 ', '2020-07-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, '  PROD_5 ', '2020-07-05');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, '  PROD_1 ', '2020-07-01');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, '  PROD_2 ', '2020-07-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, '  PROD_3 ', '2020-07-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, '  PROD_4 ', '2020-07-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, '  PROD_5 ', '2020-07-05');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (15, ' iPad', '2020-01-16');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (15, ' iPad', '2020-01-16');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (16, 'IPAD ', '2020-02-17');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (16, 'IPAD ', '2020-02-17');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (17, 'ipad', '2020-03-18');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (17, 'ipad', '2020-03-18');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (18, '  iPhone  ', '2020-01-19');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (18, '  iPhone  ', '2020-01-19');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (18, '  iPhone  ', '2020-01-19');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (19, 'IPHONE', '2020-02-20');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (18, '  iPhone  ', '2020-01-19');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (19, 'IPHONE', '2020-02-20');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (18, '  iPhone  ', '2020-01-19');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (19, 'IPHONE', '2020-02-20');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (20, 'iphone  ', '2020-03-21');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (18, '  iPhone  ', '2020-01-19');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (19, 'IPHONE', '2020-02-20');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (20, 'iphone  ', '2020-03-21');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (18, '  iPhone  ', '2020-01-19');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (19, 'IPHONE', '2020-02-20');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (20, 'iphone  ', '2020-03-21');

INSERT INTO Sales (sale_id, product_name, sale_date) VALUES (21, ' iPad', '2020-01-22');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (1, 'IPHONE', '2020-02-02');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (2, 'iphone  ', '2020-03-03');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (3, ' iPad', '2020-01-04');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (4, 'IPAD ', '2020-02-05');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (5, 'ipad', '2020-03-06');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (6, '  iPhone  ', '2020-01-07');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (7, 'IPHONE', '2020-02-08');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (8, 'iphone  ', '2020-03-09');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (9, ' iPad', '2020-01-10');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (10, 'IPAD ', '2020-02-11');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (11, 'ipad', '2020-03-12');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (12, '  iPhone  ', '2020-01-13');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (13, 'IPHONE', '2020-02-14');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (14, 'iphone  ', '2020-03-15');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (15, ' iPad', '2020-01-16');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (16, 'IPAD ', '2020-02-17');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (17, 'ipad', '2020-03-18');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (18, '  iPhone  ', '2020-01-19');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (19, 'IPHONE', '2020-02-20');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (20, 'iphone  ', '2020-03-21');

INSERT INTO [Sales] ([sale_id], [product_name], [sale_date]) VALUES (21, ' iPad', '2020-01-22');
```

