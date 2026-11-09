---
title: "Phân tích bán hàng II"
slug: "phan-tich-ban-hang-ii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "HAVING"]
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
Mỗi dòng ghi nhận một giao dịch bán gồm người bán, sản phẩm, người mua (`buyer_id`), ngày bán, số lượng và tổng số tiền.

Viết giải pháp SQL để tìm mã người mua (`buyer_id`) của những khách hàng đã từng mua sản phẩm `'S8'` nhưng **chưa từng mua** sản phẩm `'iPhone'`.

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
| 3 | 3 | 3 | 2019-05-13 | 2 | 2800 |

#### Kết quả đầu ra (Output):

| buyer_id |
| :--- |
| 1 |

#### Giải thích:

- Người mua 1 đã mua sản phẩm 1 (S8) và chưa từng mua iPhone.
- Người mua 2 đã mua sản phẩm 2 (G4), chưa từng mua S8.
- Người mua 3 đã mua sản phẩm 2 (G4) và sản phẩm 3 (iPhone).  
Do đó, chỉ có người mua 1 thỏa mãn điều kiện.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT s.buyer_id
FROM Sales s
JOIN Product p ON s.product_id = p.product_id
GROUP BY s.buyer_id
HAVING SUM(CASE WHEN p.product_name = 'S8' THEN 1 ELSE 0 END) > 0
   AND SUM(CASE WHEN p.product_name = 'iPhone' THEN 1 ELSE 0 END) = 0;
```

```sql:solution:mssql
SELECT s.[buyer_id]
FROM [Sales] s
JOIN [Product] p ON s.[product_id] = p.[product_id]
GROUP BY s.[buyer_id]
HAVING SUM(CASE WHEN p.[product_name] = 'S8' THEN 1 ELSE 0 END) > 0
   AND SUM(CASE WHEN p.[product_name] = 'iPhone' THEN 1 ELSE 0 END) = 0;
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
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (3, 3, 3, '2019-05-13', 2, 2800);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'G4', 800);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'iPhone', 1400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-01-21', 2, 2000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-17', 1, 800);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (2, 2, 3, '2019-06-02', 1, 800);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (3, 3, 3, '2019-05-13', 2, 2800);
```

```testcase:002-sample:sample:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 10, '2019-03-01', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 10, '2019-03-02', 1, 1400);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 10, '2019-03-01', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 10, '2019-03-02', 1, 1400);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-01-01', 1, 1000);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-01-01', 1, 1000);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 7, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 7, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 7, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 7, '2019-02-15', 1, 1000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 7, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 6, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 7, '2019-02-15', 1, 1000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 7, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 3, '2019-02-15', 1, 1000);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'S8', 1000);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'iPhone', 1400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Pixel', 900);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 7, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'S8', 1000);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'iPhone', 1400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Pixel', 900);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 7, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 3, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 5, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 4, '2019-02-15', 1, 1000);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 2, '2019-02-15', 1, 1000);
```
