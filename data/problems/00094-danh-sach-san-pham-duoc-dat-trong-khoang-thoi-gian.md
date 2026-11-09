---
title: "Danh sách sản phẩm được đặt trong khoảng thời gian"
slug: "danh-sach-san-pham-duoc-dat-trong-khoang-thoi-gian"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |
| product_category | varchar |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa dữ liệu về danh mục và tên các sản phẩm của công ty.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| order_date | date |
| unit | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng cho biết sản phẩm `product_id` được đặt mua vào ngày `order_date` với số lượng `unit`.

Viết giải pháp SQL để lấy tên sản phẩm `product_name` và tổng số lượng đặt hàng `unit` của các sản phẩm có tổng số lượng đặt hàng trong **tháng 2 năm 2020** đạt từ **100 đơn vị trở lên** (`>= 100`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | product_name | product_category |
| :--- | :--- | :--- |
| 1 | Leetcode Solutions | Book |
| 2 | Jewels of Stringology | Book |
| 3 | HP | Laptop |
| 4 | Lenovo | Laptop |
| 5 | Leetcode Kit | T-shirt |

Bảng `Orders`:

| product_id | order_date | unit |
| :--- | :--- | :--- |
| 1 | 2020-02-05 | 60 |
| 1 | 2020-02-10 | 70 |
| 2 | 2020-01-18 | 30 |
| 2 | 2020-02-11 | 80 |
| 3 | 2020-02-17 | 2 |
| 3 | 2020-02-24 | 3 |
| 4 | 2020-03-01 | 20 |
| 4 | 2020-03-04 | 30 |
| 4 | 2020-03-04 | 60 |
| 5 | 2020-02-25 | 50 |
| 5 | 2020-02-27 | 50 |
| 5 | 2020-03-01 | 50 |

#### Kết quả đầu ra (Output):

| product_name | unit |
| :--- | :--- |
| Leetcode Solutions | 130 |
| Leetcode Kit | 100 |

#### Giải thích:

- Sản phẩm 1 (Leetcode Solutions): Đặt mua 60 + 70 = 130 đơn vị trong tháng 2/2020 (>= 100).
- Sản phẩm 2 (Jewels of Stringology): Đặt mua 80 đơn vị trong tháng 2/2020 (< 100, đơn đặt hàng tháng 1 không tính).
- Sản phẩm 3 (HP): Đặt mua 2 + 3 = 5 đơn vị (< 100).
- Sản phẩm 4 (Lenovo): Không có đơn hàng nào trong tháng 2/2020.
- Sản phẩm 5 (Leetcode Kit): Đặt mua 50 + 50 = 100 đơn vị trong tháng 2/2020 (>= 100, đơn đặt ngày 2020-03-01 không tính).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p.product_name,
    SUM(o.unit) AS unit
FROM Products p
JOIN Orders o ON p.product_id = o.product_id
WHERE o.order_date BETWEEN '2020-02-01' AND '2020-02-29'
GROUP BY p.product_id, p.product_name
HAVING SUM(o.unit) >= 100;
```

```sql:solution:mssql
SELECT
    p.[product_name],
    SUM(o.[unit]) AS unit
FROM [Products] p
JOIN [Orders] o ON p.[product_id] = o.[product_id]
WHERE o.[order_date] BETWEEN '2020-02-01' AND '2020-02-29'
GROUP BY p.[product_id], p.[product_name]
HAVING SUM(o.[unit]) >= 100;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    product_name VARCHAR(40),
    product_category VARCHAR(40)
);

CREATE TABLE IF NOT EXISTS Orders (
    product_id INT,
    order_date DATE,
    unit INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [product_name] VARCHAR(40),
    [product_category] VARCHAR(40)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [product_id] INT,
    [order_date] DATE,
    [unit] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Leetcode Solutions', 'Book');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Jewels of Stringology', 'Book');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'HP', 'Laptop');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Lenovo', 'Laptop');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Leetcode Kit', 'T-shirt');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-05', '60');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-10', '70');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-18', '30');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-11', '80');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-17', '2');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-24', '3');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-01', '20');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-04', '30');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-04', '60');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-25', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-27', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-03-01', '50');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Leetcode Solutions', 'Book');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Jewels of Stringology', 'Book');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'HP', 'Laptop');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Lenovo', 'Laptop');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Leetcode Kit', 'T-shirt');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-05', 60);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-10', 70);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-18', 30);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-11', 80);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-17', 2);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-24', 3);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-01', 20);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-04', 30);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-04', 60);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-25', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-27', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-03-01', 50);
```

```testcase:002-sample:sample:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Leetcode Solutions', 'Book');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Leetcode Solutions', 'Book');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Jewels of Stringology', 'Book');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Jewels of Stringology', 'Book');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'HP', 'Laptop');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'HP', 'Laptop');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Lenovo', 'Laptop');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Lenovo', 'Laptop');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Leetcode Kit', 'T-shirt');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Leetcode Kit', 'T-shirt');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-05', '60');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-05', '60');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-10', '70');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-10', '70');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-18', '30');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-18', '30');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-11', '80');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-11', '80');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-17', '2');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-17', '2');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-24', '3');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-24', '3');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-01', '20');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-01', '20');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-04', '30');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-04', '30');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-04', '60');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-03-04', '60');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-25', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-25', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-27', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-27', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-03-01', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-03-01', '50');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Leetcode Solutions', 'Book');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Leetcode Solutions', 'Book');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Jewels of Stringology', 'Book');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Jewels of Stringology', 'Book');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'HP', 'Laptop');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'HP', 'Laptop');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Lenovo', 'Laptop');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Lenovo', 'Laptop');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Leetcode Kit', 'T-shirt');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Leetcode Kit', 'T-shirt');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-05', 60);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-05', 60);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-10', 70);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-10', 70);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-18', 30);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-18', 30);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-11', 80);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-11', 80);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-17', 2);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-17', 2);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-24', 3);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-24', 3);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-01', 20);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-01', 20);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-04', 30);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-04', 30);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-04', 60);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-03-04', 60);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-25', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-25', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-27', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-27', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-03-01', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-03-01', 50);
```

```testcase:003-sample:sample:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Leetcode Solutions', 'Book');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Leetcode Solutions', 'Book');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'ProductA', 'CatA');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-15', '100');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'ProductA', 'CatA');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-15', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'ProductA', 'CatA');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-15', '99');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'ProductA', 'CatA');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-15', 99);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'ProductA', 'CatA');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-31', '100');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-03-01', '100');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'ProductA', 'CatA');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-31', 100);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-03-01', 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'LeapBook', 'Book');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-29', '150');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'LeapBook', 'Book');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-29', 150);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'P1', 'C1');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'P2', 'C2');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-10', '50');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-10', '60');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'P1', 'C1');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'P2', 'C2');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-10', 50);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-10', 60);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-04', '72');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-28', '21');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-22', '51');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-12', '80');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-18', '21');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-14', '20');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-15', '42');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-26', '33');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Item_5', 'Cat');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('6', 'Item_6', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('6', '2020-02-09', '28');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-04', 72);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-28', 21);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-22', 51);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-12', 80);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-18', 21);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-14', 20);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-15', 42);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-26', 33);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Item_5', 'Cat');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (6, 'Item_6', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (6, '2020-02-09', 28);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-23', '37');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-28', '24');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-26', '43');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-02', '54');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-25', '21');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-02', '75');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-09', '30');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-23', 37);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-28', 24);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-26', 43);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-02', 54);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-25', 21);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-02', 75);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-09', 30);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-19', '80');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-07', '76');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-16', '21');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-18', '77');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-01-15', '50');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-19', 80);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-07', 76);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-16', 21);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-18', 77);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-01-15', 50);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-02', '28');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-21', '55');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-07', '71');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-19', '59');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-20', '80');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-23', '30');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-22', '34');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Item_5', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-17', '62');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('6', 'Item_6', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('6', '2020-02-12', '61');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('6', '2020-02-14', '29');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('6', '2020-01-15', '50');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-02', 28);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-21', 55);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-07', 71);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-19', 59);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-20', 80);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-23', 30);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-22', 34);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Item_5', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-17', 62);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (6, 'Item_6', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (6, '2020-02-12', 61);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (6, '2020-02-14', 29);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (6, '2020-01-15', 50);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-20', '66');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-05', '49');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-27', '29');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-18', '70');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-10', '52');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-02', '60');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-20', '61');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Item_5', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-28', '29');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('6', 'Item_6', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('6', '2020-02-05', '39');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-20', 66);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-05', 49);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-27', 29);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-18', 70);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-10', 52);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-02', 60);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-20', 61);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Item_5', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-28', 29);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (6, 'Item_6', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (6, '2020-02-05', 39);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-04', '20');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-05', '72');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-28', '59');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-13', '25');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-04', 20);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-05', 72);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-28', 59);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-13', 25);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-23', '71');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-03', '59');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-15', '37');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-23', 71);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-03', 59);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-15', 37);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-21', '43');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-15', '70');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-01', '31');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-25', '38');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-14', '41');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-01', '56');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-17', '35');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Item_5', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-16', '68');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-11', '70');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-16', '68');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('6', 'Item_6', 'Cat');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-21', 43);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-15', 70);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-01', 31);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-25', 38);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-14', 41);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-01', 56);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-17', 35);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Item_5', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-16', 68);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-11', 70);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-16', 68);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (6, 'Item_6', 'Cat');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-18', '76');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-03', '33');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-15', '50');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-18', 76);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-03', 33);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-15', 50);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-09', '32');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-24', '79');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-13', '57');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-05', '38');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-12', '53');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-23', '62');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-16', '57');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-09', 32);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-24', 79);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-13', 57);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-05', 38);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-12', 53);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-23', 62);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-16', 57);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-12', '61');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-17', '77');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-08', '62');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-05', '47');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-22', '78');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-06', '29');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Item_5', 'Cat');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('6', 'Item_6', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('6', '2020-02-25', '66');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('6', '2020-01-15', '50');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-12', 61);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-17', 77);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-08', 62);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-05', 47);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-22', 78);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-06', 29);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Item_5', 'Cat');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (6, 'Item_6', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (6, '2020-02-25', 66);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (6, '2020-01-15', 50);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-21', '64');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-16', '22');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-14', '78');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-26', '26');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-21', '77');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-20', '49');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-21', 64);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-16', 22);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-14', 78);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-26', 26);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-21', 77);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-20', 49);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-26', '79');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-07', '54');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-23', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-06', '25');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-26', '64');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-24', '29');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-09', '49');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-16', '51');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-18', '36');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-02', '58');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Item_5', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-04', '65');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-01-15', '50');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-26', 79);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-07', 54);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-23', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-06', 25);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-26', 64);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-24', 29);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-09', 49);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-16', 51);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-18', 36);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-02', 58);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Item_5', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-04', 65);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-01-15', 50);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-01', '79');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-15', '46');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-26', '30');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-13', '74');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-22', '79');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-01', '54');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-02-16', '63');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-01', 79);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-15', 46);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-26', 30);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-13', 74);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-22', 79);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-01', 54);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-02-16', 63);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-09', '69');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-02', '34');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-18', '31');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-09', 69);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-02', 34);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-18', 31);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, product_category) VALUES ('1', 'Item_1', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-27', '57');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-07', '44');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('1', '2020-02-27', '73');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('2', 'Item_2', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-07', '24');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-17', '42');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-02-19', '64');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('2', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('3', 'Item_3', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('3', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('4', 'Item_4', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-19', '25');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-20', '25');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('4', '2020-02-26', '35');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('5', 'Item_5', 'Cat');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-02-05', '70');

INSERT INTO Orders (product_id, order_date, unit) VALUES ('5', '2020-01-15', '50');

INSERT INTO Products (product_id, product_name, product_category) VALUES ('6', 'Item_6', 'Cat');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (1, 'Item_1', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-27', 57);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-07', 44);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (1, '2020-02-27', 73);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (2, 'Item_2', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-07', 24);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-17', 42);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-02-19', 64);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (2, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (3, 'Item_3', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (3, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (4, 'Item_4', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-19', 25);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-20', 25);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (4, '2020-02-26', 35);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (5, 'Item_5', 'Cat');

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-02-05', 70);

INSERT INTO [Orders] ([product_id], [order_date], [unit]) VALUES (5, '2020-01-15', 50);

INSERT INTO [Products] ([product_id], [product_name], [product_category]) VALUES (6, 'Item_6', 'Cat');
```
