---
title: "Khách hàng mua tất cả sản phẩm"
slug: "khach-hang-mua-tat-ca-san-pham"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customer`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| product_key | int |

Bảng này có thể chứa các dòng trùng lặp. Mỗi dòng trong bảng thể hiện rằng khách hàng `customer_id` đã mua sản phẩm có mã `product_key`.  
`product_key` là khóa ngoại tham chiếu đến bảng `Product`.

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_key | int |

`product_key` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu mã định danh của một sản phẩm có trong hệ thống cửa hàng.

Viết giải pháp SQL để báo cáo danh sách mã khách hàng (`customer_id`) của những khách hàng đã mua toàn bộ tất cả các sản phẩm có trong bảng `Product`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customer`:

| customer_id | product_key |
| :--- | :--- |
| 1 | 5 |
| 2 | 6 |
| 3 | 5 |
| 3 | 6 |
| 1 | 6 |

Bảng `Product`:

| product_key |
| :--- |
| 5 |
| 6 |

#### Kết quả đầu ra (Output):

| customer_id |
| :--- |
| 1 |
| 3 |

#### Giải thích:

Các sản phẩm hiện có trong cửa hàng là 5 và 6.  
- Khách hàng 1 đã mua cả sản phẩm 5 và 6.
- Khách hàng 2 chỉ mua sản phẩm 6.
- Khách hàng 3 đã mua cả sản phẩm 5 và 6.  
Do đó, khách hàng 1 và 3 là những người đã mua tất cả sản phẩm.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT customer_id
FROM Customer
GROUP BY customer_id
HAVING COUNT(DISTINCT product_key) = (SELECT COUNT(1) FROM Product);
```

```sql:solution:mssql
SELECT [customer_id]
FROM [Customer]
GROUP BY [customer_id]
HAVING COUNT(DISTINCT [product_key]) = (SELECT COUNT(1) FROM [Product]);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customer (
    customer_id INT,
    product_key INT
);

CREATE TABLE IF NOT EXISTS Product (
    product_key INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customer')
CREATE TABLE [Customer] (
    [customer_id] INT,
    [product_key] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Product')
CREATE TABLE [Product] (
    [product_key] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customer (customer_id, product_key) VALUES (1, 5);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 6);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 5);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 6);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 6);
INSERT INTO Product (product_key) VALUES (5);
INSERT INTO Product (product_key) VALUES (6);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 5);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 6);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 5);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 6);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 6);
INSERT INTO [Product] ([product_key]) VALUES (5);
INSERT INTO [Product] ([product_key]) VALUES (6);
```

```testcase:002-sample:sample:mysql
INSERT INTO Customer (customer_id, product_key) VALUES (1, 10);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 10);
INSERT INTO Product (product_key) VALUES (10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 10);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 10);
INSERT INTO [Product] ([product_key]) VALUES (10);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Customer (customer_id, product_key) VALUES (1, 1);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 2);
INSERT INTO Product (product_key) VALUES (1);
INSERT INTO Product (product_key) VALUES (2);
INSERT INTO Product (product_key) VALUES (3);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 1);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 2);
INSERT INTO [Product] ([product_key]) VALUES (1);
INSERT INTO [Product] ([product_key]) VALUES (2);
INSERT INTO [Product] ([product_key]) VALUES (3);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 103);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 103);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (7, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (7, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (8, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (8, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (8, 103);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (7, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (7, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (8, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (8, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (8, 103);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Product (product_key) VALUES (105);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 105);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Product] ([product_key]) VALUES (105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 105);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Product (product_key) VALUES (105);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 105);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Product] ([product_key]) VALUES (105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 105);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (7, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (7, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (8, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (8, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (8, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (8, 104);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (7, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (7, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (8, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (8, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (8, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (8, 104);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Product (product_key) VALUES (105);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 105);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Product] ([product_key]) VALUES (105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 105);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Product (product_key) VALUES (105);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 105);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Product] ([product_key]) VALUES (105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 105);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Product (product_key) VALUES (105);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Product] ([product_key]) VALUES (105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Product (product_key) VALUES (105);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (6, 105);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Product] ([product_key]) VALUES (105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (6, 105);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (4, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (5, 103);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (4, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (5, 103);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (2, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (2, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 102);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 102);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_key) VALUES (101);
INSERT INTO Product (product_key) VALUES (102);
INSERT INTO Product (product_key) VALUES (103);
INSERT INTO Product (product_key) VALUES (104);
INSERT INTO Product (product_key) VALUES (105);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 102);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 103);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (1, 105);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 101);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 104);
INSERT INTO Customer (customer_id, product_key) VALUES (3, 103);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_key]) VALUES (101);
INSERT INTO [Product] ([product_key]) VALUES (102);
INSERT INTO [Product] ([product_key]) VALUES (103);
INSERT INTO [Product] ([product_key]) VALUES (104);
INSERT INTO [Product] ([product_key]) VALUES (105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 102);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 103);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (1, 105);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 101);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 104);
INSERT INTO [Customer] ([customer_id], [product_key]) VALUES (3, 103);
```
