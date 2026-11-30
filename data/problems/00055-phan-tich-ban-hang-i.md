---
title: "Phân tích bán hàng I"
slug: "phan-tich-ban-hang-i"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |
| unit_price | int |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sản phẩm, tên sản phẩm và đơn giá tương ứng.

Bảng: `Sales`

| Column Name | Type |
| :--- | :--- |
| seller_id | int |
| product_id | int |
| buyer_id | int |
| sale_date | date |
| quantity | int |
| price | int |

Bảng này có thể chứa các dòng trùng lặp.  
`product_id` là khóa ngoại tham chiếu đến bảng `Product`.  
Mỗi dòng chứa thông tin về một giao dịch bán: người bán (`seller_id`), người mua (`buyer_id`), ngày bán (`sale_date`), số lượng (`quantity`), và tổng tiền bán (`price`).

Viết giải pháp SQL để tìm người bán (`seller_id`) có tổng doanh số (tổng giá trị `price`) cao nhất. Trong trường hợp có nhiều người bán cùng đạt mức doanh số cao nhất, hãy báo cáo tất cả những người bán đó.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Product`:

| product_id | product_name | unit_price |
| :--- | :--- | :--- |
| 1 | S8 | 1000 |
| 2 | G4 | 800 |
| 3 | iPhone | 1400 |

Bảng `Sales`:

| seller_id | product_id | buyer_id | sale_date | quantity | price |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 1 | 2019-01-21 | 2 | 2000 |
| 1 | 2 | 2 | 2019-02-17 | 1 | 800 |
| 2 | 2 | 3 | 2019-06-02 | 1 | 800 |
| 3 | 3 | 4 | 2019-05-13 | 2 | 2800 |

#### Kết quả đầu ra (Output):

| seller_id |
| :--- |
| 1 |
| 3 |

#### Giải thích:

- Người bán 1 có tổng doanh số là: `2000 + 800 = 2800`.
- Người bán 2 có tổng doanh số là: `800`.
- Người bán 3 có tổng doanh số là: `2800`.  
Cả người bán 1 và người bán 3 đều đạt tổng doanh số cao nhất là 2800, do đó cả hai đều xuất hiện trong kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT seller_id
FROM Sales
GROUP BY seller_id
HAVING SUM(price) >= ALL (
    SELECT SUM(price)
    FROM Sales
    GROUP BY seller_id
);
```

```sql:solution:mssql
SELECT [seller_id]
FROM [Sales]
GROUP BY [seller_id]
HAVING SUM([price]) >= ALL (
    SELECT SUM([price])
    FROM [Sales]
    GROUP BY [seller_id]
);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Product (
    product_id INT,
    product_name VARCHAR(10),
    unit_price INT
);

CREATE TABLE IF NOT EXISTS Sales (
    seller_id INT,
    product_id INT,
    buyer_id INT,
    sale_date DATE,
    quantity INT,
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Product')
CREATE TABLE [Product] (
    [product_id] INT,
    [product_name] VARCHAR(10),
    [unit_price] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sales')
CREATE TABLE [Sales] (
    [seller_id] INT,
    [product_id] INT,
    [buyer_id] INT,
    [sale_date] DATE,
    [quantity] INT,
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'G4', 800);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'iPhone', 1400);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-01-21', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-17', 1, 800);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 3, '2019-06-02', 1, 800);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 4, '2019-05-13', 2, 2800);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'G4', 800);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'iPhone', 1400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-01-21', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-17', 1, 800);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 3, '2019-06-02', 1, 800);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 4, '2019-05-13', 2, 2800);
```

```testcase:002-sample:sample:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-01-10', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 2, '2020-01-12', 1, 1500);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-01-10', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 2, '2020-01-12', 1, 1500);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (10, 1, 1, '2020-05-01', 1, 999);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (10, 1, 1, '2020-05-01', 1, 999);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-03-19', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 8, '2019-07-26', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 7, '2019-01-18', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 9, '2019-08-17', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-07-16', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 7, '2019-06-10', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-04-17', 2, 1500);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-03-19', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 8, '2019-07-26', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 7, '2019-01-18', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 9, '2019-08-17', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-07-16', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 7, '2019-06-10', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-04-17', 2, 1500);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 5, '2019-08-16', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 3, '2019-02-22', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-06-18', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 10, '2019-08-25', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-18', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 9, '2019-03-18', 2, 2000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 5, '2019-08-16', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 3, '2019-02-22', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-06-18', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 10, '2019-08-25', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-18', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 9, '2019-03-18', 2, 2000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 6, '2019-01-11', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 4, '2019-08-26', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 7, '2019-08-16', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 9, '2019-06-24', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 1, '2019-09-18', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-07-16', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 9, '2019-04-25', 3, 500);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 6, '2019-01-11', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 4, '2019-08-26', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 7, '2019-08-16', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 9, '2019-06-24', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 1, '2019-09-18', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-07-16', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 9, '2019-04-25', 3, 500);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (5, 1, 7, '2019-08-18', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 6, '2019-07-20', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-01-12', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (5, 3, 1, '2019-06-11', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (6, 3, 9, '2019-09-17', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (6, 1, 9, '2019-01-21', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 3, 1, '2019-04-18', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 10, '2019-05-27', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (5, 3, 9, '2019-02-22', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 3, 1, '2019-09-13', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (6, 3, 1, '2019-04-15', 1, 1500);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (5, 1, 7, '2019-08-18', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 6, '2019-07-20', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-01-12', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (5, 3, 1, '2019-06-11', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (6, 3, 9, '2019-09-17', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (6, 1, 9, '2019-01-21', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 3, 1, '2019-04-18', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 10, '2019-05-27', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (5, 3, 9, '2019-02-22', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 3, 1, '2019-09-13', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (6, 3, 1, '2019-04-15', 1, 1500);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 1, '2019-07-12', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 7, '2019-07-13', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-25', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 5, '2019-07-10', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 6, '2019-06-25', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-09-20', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-06-24', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 10, '2019-08-13', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 2, '2019-03-20', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 7, '2019-03-23', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-04-10', 3, 500);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 1, '2019-07-12', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 7, '2019-07-13', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-25', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 5, '2019-07-10', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 6, '2019-06-25', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-09-20', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-06-24', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 10, '2019-08-13', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 2, '2019-03-20', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 7, '2019-03-23', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-04-10', 3, 500);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 7, '2019-08-11', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 4, '2019-04-21', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 9, '2019-02-27', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 7, '2019-04-10', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 5, '2019-05-12', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 6, '2019-03-12', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 2, '2019-03-22', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 3, '2019-05-17', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 7, '2019-05-25', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 5, '2019-09-19', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 10, '2019-04-21', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-06-17', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 6, '2019-09-12', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-05-20', 2, 1500);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 7, '2019-08-11', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 4, '2019-04-21', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 9, '2019-02-27', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 7, '2019-04-10', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 5, '2019-05-12', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 6, '2019-03-12', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 2, '2019-03-22', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 3, '2019-05-17', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 7, '2019-05-25', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 5, '2019-09-19', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 10, '2019-04-21', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-06-17', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 6, '2019-09-12', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-05-20', 2, 1500);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 2, 7, '2019-05-22', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (5, 3, 6, '2019-09-16', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 2, 1, '2019-08-25', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (5, 3, 1, '2019-02-21', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 10, '2019-05-16', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (6, 3, 6, '2019-09-14', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (5, 3, 9, '2019-04-22', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 2, '2019-03-17', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 10, '2019-06-15', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 7, '2019-04-21', 1, 3000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 2, 7, '2019-05-22', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (5, 3, 6, '2019-09-16', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 2, 1, '2019-08-25', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (5, 3, 1, '2019-02-21', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 10, '2019-05-16', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (6, 3, 6, '2019-09-14', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (5, 3, 9, '2019-04-22', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 2, '2019-03-17', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 10, '2019-06-15', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 7, '2019-04-21', 1, 3000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 7, '2019-04-22', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 9, '2019-06-21', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 3, '2019-09-22', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 4, '2019-07-16', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 5, '2019-01-15', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 4, '2019-05-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 9, '2019-01-24', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 10, '2019-05-16', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 6, '2019-02-25', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-25', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 4, '2019-03-10', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 10, '2019-05-17', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 1, '2019-09-15', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 6, '2019-04-19', 2, 500);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 7, '2019-04-22', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 9, '2019-06-21', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 3, '2019-09-22', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 4, '2019-07-16', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 5, '2019-01-15', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 4, '2019-05-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 9, '2019-01-24', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 10, '2019-05-16', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 6, '2019-02-25', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-25', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 4, '2019-03-10', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 10, '2019-05-17', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 1, '2019-09-15', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 6, '2019-04-19', 2, 500);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 1, 7, '2019-02-11', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (5, 3, 5, '2019-08-16', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 7, '2019-07-21', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 8, '2019-08-21', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 7, '2019-07-19', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 7, '2019-04-18', 2, 1000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 1, 7, '2019-02-11', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (5, 3, 5, '2019-08-16', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 7, '2019-07-21', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 8, '2019-08-21', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 7, '2019-07-19', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 7, '2019-04-18', 2, 1000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 6, '2019-07-20', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 2, '2019-09-16', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 8, '2019-03-21', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 1, 6, '2019-05-16', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 1, '2019-01-24', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 9, '2019-04-22', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 9, '2019-01-26', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 6, '2019-09-16', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 7, '2019-02-20', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 1, '2019-09-10', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 5, '2019-07-23', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 10, '2019-09-26', 2, 2000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 6, '2019-07-20', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 2, '2019-09-16', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 8, '2019-03-21', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 1, 6, '2019-05-16', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 1, '2019-01-24', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 9, '2019-04-22', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 9, '2019-01-26', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 6, '2019-09-16', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 7, '2019-02-20', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 1, '2019-09-10', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 5, '2019-07-23', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 10, '2019-09-26', 2, 2000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 6, '2019-04-18', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 5, '2019-04-14', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 5, '2019-09-11', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 9, '2019-02-17', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-06-15', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 8, '2019-02-22', 3, 1000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 6, '2019-04-18', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 5, '2019-04-14', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 5, '2019-09-11', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 9, '2019-02-17', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-06-15', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 8, '2019-02-22', 3, 1000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 9, '2019-09-25', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 10, '2019-05-26', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 9, '2019-07-12', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 10, '2019-03-11', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 6, '2019-02-25', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-04-26', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-05-15', 2, 1000);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 9, '2019-09-25', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 10, '2019-05-26', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 9, '2019-07-12', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 10, '2019-03-11', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 6, '2019-02-25', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-04-26', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-05-15', 2, 1000);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 7, '2019-09-17', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 10, '2019-07-13', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 9, '2019-09-23', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 1, 10, '2019-04-18', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 1, 10, '2019-03-23', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 2, 2, '2019-09-23', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 8, '2019-06-14', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 8, '2019-07-26', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-07-12', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 5, '2019-03-15', 1, 2000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 7, '2019-09-17', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 10, '2019-07-13', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 9, '2019-09-23', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 1, 10, '2019-04-18', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 1, 10, '2019-03-23', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 2, 2, '2019-09-23', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 8, '2019-06-14', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 8, '2019-07-26', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-07-12', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 5, '2019-03-15', 1, 2000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 8, '2019-06-12', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 10, '2019-08-13', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 10, '2019-03-13', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 5, '2019-09-20', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-07-10', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 10, '2019-08-16', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 8, '2019-03-26', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 9, '2019-06-21', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 3, '2019-02-19', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 9, '2019-05-13', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 1, '2019-04-24', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-04-25', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 6, '2019-08-13', 3, 500);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 8, '2019-06-12', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 10, '2019-08-13', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 10, '2019-03-13', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 5, '2019-09-20', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-07-10', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 10, '2019-08-16', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 8, '2019-03-26', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 9, '2019-06-21', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 3, '2019-02-19', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 9, '2019-05-13', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 1, '2019-04-24', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-04-25', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 6, '2019-08-13', 3, 500);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 8, '2019-02-21', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 5, '2019-03-21', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 7, '2019-09-25', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 10, '2019-08-10', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 10, '2019-01-16', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 6, '2019-07-17', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 7, '2019-09-28', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-01-11', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-04-22', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-03-19', 2, 500);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 8, '2019-02-21', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 5, '2019-03-21', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 7, '2019-09-25', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 10, '2019-08-10', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 10, '2019-01-16', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 6, '2019-07-17', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 7, '2019-09-28', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-01-11', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-04-22', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-03-19', 2, 500);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 8, '2019-08-22', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 6, '2019-08-13', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 1, '2019-04-28', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 6, '2019-05-19', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 2, 10, '2019-01-17', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-06-16', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 1, 6, '2019-03-14', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 5, '2019-04-21', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 7, '2019-07-25', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 8, '2019-08-17', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 10, '2019-02-16', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (4, 1, 5, '2019-08-24', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 10, '2019-04-13', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 8, '2019-08-25', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 1, '2019-05-21', 2, 1000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 8, '2019-08-22', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 6, '2019-08-13', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 1, '2019-04-28', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 6, '2019-05-19', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 2, 10, '2019-01-17', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-06-16', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 1, 6, '2019-03-14', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 5, '2019-04-21', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 7, '2019-07-25', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 8, '2019-08-17', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 10, '2019-02-16', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (4, 1, 5, '2019-08-24', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 10, '2019-04-13', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 8, '2019-08-25', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 1, '2019-05-21', 2, 1000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-20', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 2, '2019-01-21', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-05-26', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 10, '2019-04-27', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 7, '2019-07-15', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 2, '2019-06-10', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 10, '2019-08-16', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 6, '2019-08-22', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 2, '2019-09-17', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-04-15', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 7, '2019-06-26', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 1, '2019-02-22', 1, 500);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-20', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 2, '2019-01-21', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-05-26', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 10, '2019-04-27', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 7, '2019-07-15', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 2, '2019-06-10', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 10, '2019-08-16', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 6, '2019-08-22', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 2, '2019-09-17', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-04-15', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 7, '2019-06-26', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 1, '2019-02-22', 1, 500);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 2, '2019-06-21', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-05-14', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 10, '2019-09-24', 2, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 8, '2019-07-12', 2, 2000);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 2, '2019-06-21', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-05-14', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 10, '2019-09-24', 2, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 8, '2019-07-12', 2, 2000);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 8, '2019-05-18', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 9, '2019-09-26', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 10, '2019-03-18', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 5, '2019-05-20', 3, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 6, '2019-09-24', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 10, '2019-02-26', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 7, '2019-03-11', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-03-18', 2, 500);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 8, '2019-05-18', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 9, '2019-09-26', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 10, '2019-03-18', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 5, '2019-05-20', 3, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 6, '2019-09-24', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 10, '2019-02-26', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 7, '2019-03-11', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-03-18', 2, 500);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 1, '2019-06-28', 1, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 6, '2019-06-21', 2, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-09-12', 1, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 7, '2019-04-24', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 7, '2019-07-16', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 9, '2019-01-14', 2, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-08-10', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 6, '2019-04-10', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-18', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 10, '2019-08-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-08-16', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 10, '2019-06-15', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-04-26', 2, 1500);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 1, '2019-06-28', 1, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 6, '2019-06-21', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-09-12', 1, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 7, '2019-04-24', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 7, '2019-07-16', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 9, '2019-01-14', 2, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-08-10', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 6, '2019-04-10', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-18', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 10, '2019-08-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-08-16', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 10, '2019-06-15', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-04-26', 2, 1500);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 10, '2019-03-11', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 6, '2019-09-15', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 5, '2019-06-17', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 7, '2019-08-13', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 3, 2, '2019-09-26', 1, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 8, '2019-04-17', 3, 1500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 8, '2019-08-24', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 1, 7, '2019-03-23', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 2, '2019-08-17', 3, 2000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 2, 5, '2019-08-24', 1, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (2, 2, 5, '2019-08-20', 2, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 9, '2019-07-12', 3, 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 1, 7, '2019-09-15', 2, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 1, '2019-06-10', 3, 3000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 10, '2019-09-23', 3, 500);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 10, '2019-03-11', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 6, '2019-09-15', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 5, '2019-06-17', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 7, '2019-08-13', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 3, 2, '2019-09-26', 1, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 8, '2019-04-17', 3, 1500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 8, '2019-08-24', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 1, 7, '2019-03-23', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 2, '2019-08-17', 3, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 2, 5, '2019-08-24', 1, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 5, '2019-08-20', 2, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 9, '2019-07-12', 3, 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 1, 7, '2019-09-15', 2, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 1, '2019-06-10', 3, 3000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 10, '2019-09-23', 3, 500);
```
