---
title: "Phân tích bán hàng III"
slug: "phan-tich-ban-hang-iii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "AGGREGATION"]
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
Mỗi dòng ghi nhận một giao dịch bán gồm người bán, sản phẩm, người mua, ngày bán (`sale_date`), số lượng và giá bán.

Viết giải pháp SQL để tìm các sản phẩm **chỉ được bán trong quý 1 năm 2019** (tức là trong khoảng thời gian từ ngày `2019-01-01` đến ngày `2019-03-31` bao gồm cả hai ngày này) và hoàn toàn không có bất kỳ giao dịch bán nào ngoài khoảng thời gian đó.

Trả về bảng kết quả gồm các cột `product_id` và `product_name` theo **thứ tự bất kỳ**.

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

| product_id | product_name |
| :--- | :--- |
| 1 | S8 |

#### Giải thích:

- Sản phẩm 1 (S8) chỉ có giao dịch bán vào ngày `2019-01-21`, nằm hoàn toàn trong quý 1 năm 2019.
- Sản phẩm 2 (G4) có giao dịch bán vào ngày `2019-02-17` (quý 1) nhưng cũng có giao dịch vào ngày `2019-06-02` (ngoài quý 1).
- Sản phẩm 3 (iPhone) chỉ bán vào ngày `2019-05-13` (ngoài quý 1).  
Do đó, chỉ có sản phẩm 1 thỏa mãn yêu cầu.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT p.product_id, p.product_name
FROM Product p
JOIN Sales s ON p.product_id = s.product_id
GROUP BY p.product_id, p.product_name
HAVING MIN(s.sale_date) >= '2019-01-01' AND MAX(s.sale_date) <= '2019-03-31';
```

```sql:solution:mssql
SELECT p.[product_id], p.[product_name]
FROM [Product] p
JOIN [Sales] s ON p.[product_id] = s.[product_id]
GROUP BY p.[product_id], p.[product_name]
HAVING MIN(s.[sale_date]) >= '2019-01-01' AND MAX(s.[sale_date]) <= '2019-03-31';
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
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'A', 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-01-01', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 2, '2019-03-31', 1, 100);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'A', 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-01-01', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 2, '2019-03-31', 1, 100);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Old', 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-12-31', 1, 100);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Old', 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-12-31', 1, 100);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-09-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-07-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-03-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-07-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-05-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-07-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-07-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-07-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-05-22', 1, 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-09-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-07-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-03-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-07-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-05-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-07-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-07-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-07-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-05-22', 1, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-11-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-07-11', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-08-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-08-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-05-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-06-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-12-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-11-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-11-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-03-10', 1, 100);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-11-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-07-11', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-08-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-08-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-05-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-06-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-12-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-11-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-11-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-03-10', 1, 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-03-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-02-11', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-04-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-01-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-02-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2020-03-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-09-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-10-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-07-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-04-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-08-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-11-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-12-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-07-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-07-20', 1, 100);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-03-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-02-11', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-04-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-01-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-02-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2020-03-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-09-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-10-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-07-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-04-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-08-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-11-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-12-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-07-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-07-20', 1, 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-07-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-08-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-07-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-02-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-11-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-03-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-03-11', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-12-17', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-01-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-11-17', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-12-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-05-11', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-03-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-10-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-09-27', 1, 100);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-07-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-08-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-07-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-02-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-11-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-03-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-03-11', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-12-17', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-01-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-11-17', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-12-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-05-11', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-03-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-10-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-09-27', 1, 100);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (5, 'Prod_5', 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-03-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-04-17', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-11-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-06-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-06-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 5, 1, '2020-09-19', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-03-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-12-15', 1, 100);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (5, 'Prod_5', 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-03-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-04-17', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-11-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-06-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-06-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 5, 1, '2020-09-19', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-03-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-12-15', 1, 100);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-05-16', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-03-25', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-07-19', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-01-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-11-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-11-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-03-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-06-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-06-19', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-12-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-04-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-11-25', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-07-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-12-26', 1, 100);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-05-16', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-03-25', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-07-19', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-01-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-11-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-11-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-03-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-06-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-06-19', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-12-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-04-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-11-25', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-07-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-12-26', 1, 100);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-11-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-02-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-09-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-01-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-09-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-06-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-12-25', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-07-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-09-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-04-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-03-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-09-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-04-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-09-24', 1, 100);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-11-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-02-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-09-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-01-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-09-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-06-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-12-25', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-07-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-09-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-04-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-03-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-09-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-04-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-09-24', 1, 100);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-07-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-06-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-07-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-07-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-01-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-06-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-09-19', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-09-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-03-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-11-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-08-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-03-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-11-17', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-05-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-06-19', 1, 100);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-07-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-06-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-07-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-07-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-01-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-06-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-09-19', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-09-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-03-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-11-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-08-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-03-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-11-17', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-05-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-06-19', 1, 100);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-09-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-07-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-07-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-12-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-04-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-06-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-01-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-05-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-12-12', 1, 100);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-09-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-07-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-07-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-12-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-04-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-06-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-01-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-05-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-12-12', 1, 100);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2020-05-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-04-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-10-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-12-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-01-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-06-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-11-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2020-03-17', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-05-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-08-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-07-25', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-09-23', 1, 100);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2020-05-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-04-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-10-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-12-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-01-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-06-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-11-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2020-03-17', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-05-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-08-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-07-25', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-09-23', 1, 100);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (5, 'Prod_5', 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 5, 1, '2019-10-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-04-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-04-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-04-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-05-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-04-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-07-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-02-12', 1, 100);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (5, 'Prod_5', 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 5, 1, '2019-10-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-04-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-04-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-04-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-05-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-04-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-07-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-02-12', 1, 100);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-12-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-06-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-02-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-10-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-07-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-05-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-06-17', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-08-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-07-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-11-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-11-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-02-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-08-22', 1, 100);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-12-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-06-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-02-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-10-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-07-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-05-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-06-17', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-08-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-07-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-11-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-11-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-02-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-08-22', 1, 100);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-06-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-04-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-05-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-03-16', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-05-16', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-08-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-10-11', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-02-14', 1, 100);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-06-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-04-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-05-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-03-16', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-05-16', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-08-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-10-11', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-02-14', 1, 100);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-12-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-05-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-04-17', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-01-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-06-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-10-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-12-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-02-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-08-14', 1, 100);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-12-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-05-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-04-17', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-01-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-06-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-10-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-12-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-02-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-08-14', 1, 100);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (5, 'Prod_5', 500);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (6, 'Prod_6', 600);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-03-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-04-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-01-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-06-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-05-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 5, 1, '2018-02-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-07-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-04-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-09-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-05-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-12-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-04-25', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 6, 1, '2018-11-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-09-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-07-18', 1, 100);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (5, 'Prod_5', 500);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (6, 'Prod_6', 600);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-03-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-04-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-01-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-06-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-05-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 5, 1, '2018-02-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-07-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-04-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-09-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-05-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-12-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-04-25', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 6, 1, '2018-11-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-09-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-07-18', 1, 100);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-09-19', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-10-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2020-10-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-08-11', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-03-14', 1, 100);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-09-19', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-10-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2020-10-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-08-11', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-03-14', 1, 100);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-05-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-10-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-07-19', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-02-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-07-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-09-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-07-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-09-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-06-11', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-06-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-07-12', 1, 100);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-05-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-10-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-07-19', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-02-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-07-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-09-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-07-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-09-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-06-11', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-06-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-07-12', 1, 100);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-04-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-06-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2020-06-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-05-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-04-22', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-09-23', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-04-12', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-02-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-11-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2020-06-25', 1, 100);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-04-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-06-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2020-06-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-05-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-04-22', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-09-23', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-04-12', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-02-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-11-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2020-06-25', 1, 100);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (5, 'Prod_5', 500);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (6, 'Prod_6', 600);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-12-10', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-01-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2018-03-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 6, 1, '2020-02-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-12-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 3, 1, '2019-12-15', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 6, 1, '2020-12-28', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 6, 1, '2018-03-11', 1, 100);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (5, 'Prod_5', 500);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (6, 'Prod_6', 600);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-12-10', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-01-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2018-03-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 6, 1, '2020-02-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-12-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 3, 1, '2019-12-15', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 6, 1, '2020-12-28', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 6, 1, '2018-03-11', 1, 100);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (3, 'Prod_3', 300);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (4, 'Prod_4', 400);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (5, 'Prod_5', 500);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-03-20', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2018-09-16', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2019-07-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-04-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 4, 1, '2020-05-13', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-03-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-06-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 5, 1, '2020-04-16', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 5, 1, '2019-06-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-12-21', 1, 100);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (3, 'Prod_3', 300);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (4, 'Prod_4', 400);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (5, 'Prod_5', 500);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-03-20', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2018-09-16', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2019-07-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-04-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 4, 1, '2020-05-13', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-03-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-06-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 5, 1, '2020-04-16', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 5, 1, '2019-06-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-12-21', 1, 100);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name, unit_price) VALUES (1, 'Prod_1', 100);
INSERT INTO Product (product_id, product_name, unit_price) VALUES (2, 'Prod_2', 200);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-11-25', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2018-10-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-04-16', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-12-18', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-10-26', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-09-19', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-11-21', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-12-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-02-16', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2020-04-24', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 1, 1, '2019-02-14', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2018-05-27', 1, 100);
INSERT INTO Sales (seller_id, product_id, buyer_id, sale_date, quantity, price) VALUES (1, 2, 1, '2019-10-28', 1, 100);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (1, 'Prod_1', 100);
INSERT INTO [Product] ([product_id], [product_name], [unit_price]) VALUES (2, 'Prod_2', 200);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-11-25', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2018-10-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-04-16', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-12-18', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-10-26', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-09-19', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-11-21', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-12-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-02-16', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2020-04-24', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 1, 1, '2019-02-14', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2018-05-27', 1, 100);
INSERT INTO [Sales] ([seller_id], [product_id], [buyer_id], [sale_date], [quantity], [price]) VALUES (1, 2, 1, '2019-10-28', 1, 100);
```
