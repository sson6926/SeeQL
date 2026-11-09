---
title: "Phân tích hành vi mua sắm của khách hàng"
slug: "phan-tich-hanh-vi-mua-sam-cua-khach-hang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| customer_id | int |
| product_id | int |
| transaction_date | date |
| amount | decimal |

`transaction_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã giao dịch `transaction_id`, mã khách hàng `customer_id`, mã sản phẩm `product_id`, ngày giao dịch `transaction_date` và số tiền thanh toán `amount`.

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| category | varchar |
| price | decimal |

`product_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sản phẩm `product_id`, danh mục ngành hàng `category` và giá sản phẩm `price`.

Viết một giải pháp SQL để phân tích hành vi mua sắm của **mỗi khách hàng**:
- `total_amount`: Tổng số tiền chi tiêu của khách hàng, làm tròn đến `2` chữ số thập phân.
- `transaction_count`: Tổng số lượt giao dịch của khách hàng.
- `unique_categories`: Số lượng danh mục ngành hàng **khác nhau** (`category`) mà khách hàng đã mua sắm.
- `avg_transaction_amount`: Giá trị chi tiêu trung bình trên mỗi giao dịch, làm tròn đến `2` chữ số thập phân.
- `top_category`: Danh mục mà khách hàng thực hiện **nhiều giao dịch nhất**. Nếu có sự hòa nhau giữa nhiều danh mục, chọn danh mục có **giao dịch gần đây nhất** (`transaction_date` lớn nhất).
- `loyalty_score`: Điểm thân thiết của khách hàng, được tính theo công thức:  
  `ROUND(transaction_count * 10 + total_amount / 100, 2)`.

Trả về bảng kết quả gồm các cột `customer_id`, `total_amount`, `transaction_count`, `unique_categories`, `avg_transaction_amount`, `top_category`, `loyalty_score`, sắp xếp theo `loyalty_score` **giảm dần**, sau đó theo `customer_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Transactions`:

| transaction_id | customer_id | product_id | transaction_date | amount |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 101 | 1 | 2023-05-01 | 100.00 |
| 2 | 101 | 2 | 2023-05-15 | 150.00 |
| 3 | 102 | 1 | 2023-06-01 | 100.00 |
| 4 | 102 | 3 | 2023-06-10 | 200.00 |
| 5 | 101 | 3 | 2023-06-20 | 200.00 |
| 6 | 102 | 2 | 2023-07-01 | 150.00 |

Bảng `Products`:

| product_id | category | price |
| :--- | :--- | :--- |
| 1 | Electronics | 100.00 |
| 2 | Clothing | 150.00 |
| 3 | Electronics | 200.00 |

#### Kết quả đầu ra (Output):

| customer_id | total_amount | transaction_count | unique_categories | avg_transaction_amount | top_category | loyalty_score |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 101 | 450.00 | 3 | 2 | 150.00 | Electronics | 34.50 |
| 102 | 450.00 | 3 | 2 | 150.00 | Electronics | 34.50 |

#### Giải thích:

- Khách hàng 101:
  - Tổng tiền: 100 + 150 + 200 = 450.00. Số giao dịch: 3. Giá trị TB: 150.00.
  - Ngành hàng: Electronics (2 lần: sp 1 và sp 3), Clothing (1 lần: sp 2) -> Unique categories: 2. Top category: Electronics.
  - Điểm thân thiết: 3 * 10 + 450.00 / 100 = 34.50.
- Khách hàng 102:
  - Tương tự có cùng tổng tiền, số giao dịch và top category là Electronics.
  - Sắp xếp theo loyalty_score giảm dần, sau đó theo customer_id tăng dần (101 trước 102).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        tr.transaction_id,
        tr.customer_id,
        tr.product_id,
        tr.transaction_date,
        tr.amount,
        p.category
    FROM Transactions tr
    JOIN Products p ON tr.product_id = p.product_id
),
P AS (
    SELECT
        customer_id,
        category,
        COUNT(1) AS cnt,
        MAX(transaction_date) AS max_date
    FROM T
    GROUP BY customer_id, category
),
R AS (
    SELECT
        customer_id,
        category,
        RANK() OVER (
            PARTITION BY customer_id
            ORDER BY cnt DESC, max_date DESC
        ) AS rk
    FROM P
)
SELECT
    t.customer_id,
    ROUND(SUM(t.amount), 2) AS total_amount,
    COUNT(1) AS transaction_count,
    COUNT(DISTINCT t.category) AS unique_categories,
    ROUND(AVG(t.amount), 2) AS avg_transaction_amount,
    r.category AS top_category,
    ROUND(COUNT(1) * 10.0 + SUM(t.amount) / 100.0, 2) AS loyalty_score
FROM T t
JOIN R r ON t.customer_id = r.customer_id AND r.rk = 1
GROUP BY t.customer_id, r.category
ORDER BY loyalty_score DESC, t.customer_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        tr.[transaction_id],
        tr.[customer_id],
        tr.[product_id],
        tr.[transaction_date],
        tr.[amount],
        p.[category]
    FROM [Transactions] tr
    JOIN [Products] p ON tr.[product_id] = p.[product_id]
),
P AS (
    SELECT
        customer_id,
        category,
        COUNT(1) AS cnt,
        MAX(transaction_date) AS max_date
    FROM T
    GROUP BY customer_id, category
),
R AS (
    SELECT
        customer_id,
        category,
        RANK() OVER (
            PARTITION BY customer_id
            ORDER BY cnt DESC, max_date DESC
        ) AS rk
    FROM P
)
SELECT
    t.customer_id,
    ROUND(SUM(t.amount), 2) AS total_amount,
    COUNT(1) AS transaction_count,
    COUNT(DISTINCT t.category) AS unique_categories,
    ROUND(AVG(t.amount * 1.0), 2) AS avg_transaction_amount,
    r.category AS top_category,
    ROUND(COUNT(1) * 10.0 + SUM(t.amount) / 100.0, 2) AS loyalty_score
FROM T t
JOIN R r ON t.customer_id = r.customer_id AND r.rk = 1
GROUP BY t.customer_id, r.category
ORDER BY loyalty_score DESC, t.customer_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Transactions (
    transaction_id INT,
    customer_id INT,
    product_id INT,
    transaction_date DATE,
    amount DECIMAL(10, 2)
);

CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    category VARCHAR(255),
    price DECIMAL(10, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [transaction_id] INT,
    [customer_id] INT,
    [product_id] INT,
    [transaction_date] DATE,
    [amount] DECIMAL(10, 2)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [category] VARCHAR(255),
    [price] DECIMAL(10, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 101, 1, '2023-05-01', 100.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 101, 2, '2023-05-15', 150.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 102, 1, '2023-06-01', 100.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (4, 102, 3, '2023-06-10', 200.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (5, 101, 3, '2023-06-20', 200.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (6, 102, 2, '2023-07-01', 150.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Electronics', 100.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Clothing', 150.0);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Electronics', 200.0);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 101, 1, '2023-05-01', 100.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 101, 2, '2023-05-15', 150.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 102, 1, '2023-06-01', 100.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (4, 102, 3, '2023-06-10', 200.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (5, 101, 3, '2023-06-20', 200.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (6, 102, 2, '2023-07-01', 150.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Electronics', 100.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Clothing', 150.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Electronics', 200.0);
```

```testcase:002-sample:sample:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 1, 10, '2023-01-01', 50.0);
INSERT INTO Products (product_id, category, price) VALUES (10, 'Books', 50.0);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 1, 10, '2023-01-01', 50.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (10, 'Books', 50.0);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 1, 1, '2023-01-01', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 1, 2, '2023-01-02', 20.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'CatA', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'CatB', 20.0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 1, 1, '2023-01-01', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 1, 2, '2023-01-02', 20.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'CatA', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'CatB', 20.0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 1, 1, '2023-01-01', 100.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 1, 1, '2023-01-02', 100.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 1, 2, '2023-01-03', 50.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Food', 100.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Toys', 50.0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 1, 1, '2023-01-01', 100.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 1, 1, '2023-01-02', 100.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 1, 2, '2023-01-03', 50.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Food', 100.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Toys', 50.0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 10, 1, '2023-01-01', 1000.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Luxury', 1000.0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 10, 1, '2023-01-01', 1000.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Luxury', 1000.0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 20, 1, '2023-01-01', 1.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 20, 1, '2023-01-02', 1.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 20, 1, '2023-01-03', 1.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Snacks', 1.0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 20, 1, '2023-01-01', 1.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 20, 1, '2023-01-02', 1.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 20, 1, '2023-01-03', 1.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Snacks', 1.0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 30, 1, '2023-01-01', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 30, 2, '2023-02-01', 20.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 30, 3, '2023-03-01', 30.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (4, 30, 4, '2023-04-01', 40.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (5, 30, 5, '2023-05-01', 50.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Category1', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Category2', 20.0);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Category3', 30.0);
INSERT INTO Products (product_id, category, price) VALUES (4, 'Category4', 40.0);
INSERT INTO Products (product_id, category, price) VALUES (5, 'Category5', 50.0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 30, 1, '2023-01-01', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 30, 2, '2023-02-01', 20.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 30, 3, '2023-03-01', 30.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (4, 30, 4, '2023-04-01', 40.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (5, 30, 5, '2023-05-01', 50.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Category1', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Category2', 20.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Category3', 30.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'Category4', 40.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (5, 'Category5', 50.0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 40, 1, '2023-01-01', 100.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 50, 1, '2023-01-01', 100.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Home', 100.0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 40, 1, '2023-01-01', 100.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 50, 1, '2023-01-01', 100.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Home', 100.0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 101, 2, '2023-05-11', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 102, 1, '2023-05-12', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 100, 2, '2023-05-13', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (4, 101, 1, '2023-05-14', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (5, 102, 2, '2023-05-15', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (6, 100, 1, '2023-05-16', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (7, 101, 2, '2023-05-17', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (8, 102, 1, '2023-05-18', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (9, 100, 2, '2023-05-19', 50.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Office', 50.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Garden', 50.0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 101, 2, '2023-05-11', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 102, 1, '2023-05-12', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 100, 2, '2023-05-13', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (4, 101, 1, '2023-05-14', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (5, 102, 2, '2023-05-15', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (6, 100, 1, '2023-05-16', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (7, 101, 2, '2023-05-17', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (8, 102, 1, '2023-05-18', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (9, 100, 2, '2023-05-19', 50.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Office', 50.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Garden', 50.0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 60, 1, '2023-01-01', 99.99);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 60, 1, '2023-01-02', 99.99);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Tech', 99.99);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 60, 1, '2023-01-01', 99.99);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 60, 1, '2023-01-02', 99.99);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Tech', 99.99);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 70, 1, '2023-01-01', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 70, 2, '2023-01-02', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 70, 3, '2023-01-03', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'A', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'B', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (3, 'C', 10.0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 70, 1, '2023-01-01', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 70, 2, '2023-01-02', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 70, 3, '2023-01-03', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'A', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'B', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'C', 10.0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 80, 1, '2023-08-01', 500.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 80, 2, '2023-08-02', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 80, 1, '2023-08-03', 500.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Appliances', 500.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Accessories', 50.0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 80, 1, '2023-08-01', 500.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 80, 2, '2023-08-02', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 80, 1, '2023-08-03', 500.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Appliances', 500.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Accessories', 50.0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 90, 1, '2023-09-01', 0.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Freebies', 0.0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 90, 1, '2023-09-01', 0.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Freebies', 0.0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 1000, 1, '2023-01-01', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 1000, 1, '2023-01-02', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 1000, 1, '2023-01-03', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (4, 1000, 1, '2023-01-04', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (5, 1000, 1, '2023-01-05', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (6, 1000, 1, '2023-01-06', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (7, 1000, 1, '2023-01-07', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (8, 1000, 1, '2023-01-08', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (9, 1000, 1, '2023-01-09', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (10, 1000, 1, '2023-01-10', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (11, 1000, 1, '2023-01-11', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (12, 1000, 1, '2023-01-12', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (13, 1000, 1, '2023-01-13', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (14, 1000, 1, '2023-01-14', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (15, 1000, 1, '2023-01-15', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (16, 1000, 1, '2023-01-16', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (17, 1000, 1, '2023-01-17', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (18, 1000, 1, '2023-01-18', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (19, 1000, 1, '2023-01-19', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (20, 1000, 1, '2023-01-20', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Daily', 10.0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 1000, 1, '2023-01-01', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 1000, 1, '2023-01-02', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 1000, 1, '2023-01-03', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (4, 1000, 1, '2023-01-04', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (5, 1000, 1, '2023-01-05', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (6, 1000, 1, '2023-01-06', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (7, 1000, 1, '2023-01-07', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (8, 1000, 1, '2023-01-08', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (9, 1000, 1, '2023-01-09', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (10, 1000, 1, '2023-01-10', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (11, 1000, 1, '2023-01-11', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (12, 1000, 1, '2023-01-12', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (13, 1000, 1, '2023-01-13', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (14, 1000, 1, '2023-01-14', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (15, 1000, 1, '2023-01-15', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (16, 1000, 1, '2023-01-16', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (17, 1000, 1, '2023-01-17', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (18, 1000, 1, '2023-01-18', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (19, 1000, 1, '2023-01-19', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (20, 1000, 1, '2023-01-20', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Daily', 10.0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 110, 1, '2023-10-01', 15.25);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 110, 2, '2023-10-02', 25.75);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Cat1', 15.25);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Cat2', 25.75);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 110, 1, '2023-10-01', 15.25);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 110, 2, '2023-10-02', 25.75);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Cat1', 15.25);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Cat2', 25.75);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 120, 1, '2023-11-01', 123.45);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 120, 1, '2023-11-02', 678.9);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Hardware', 100.0);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 120, 1, '2023-11-01', 123.45);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 120, 1, '2023-11-02', 678.9);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Hardware', 100.0);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 130, 1, '2023-01-01', 100.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 131, 1, '2023-01-01', 200.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 132, 1, '2023-01-01', 300.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Tools', 100.0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 130, 1, '2023-01-01', 100.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 131, 1, '2023-01-01', 200.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 132, 1, '2023-01-01', 300.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Tools', 100.0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 140, 1, '2023-02-01', 50.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 140, 2, '2023-02-02', 60.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 140, 2, '2023-02-03', 70.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (4, 140, 1, '2023-02-04', 80.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'CatA', 50.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'CatB', 60.0);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 140, 1, '2023-02-01', 50.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 140, 2, '2023-02-02', 60.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 140, 2, '2023-02-03', 70.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (4, 140, 1, '2023-02-04', 80.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'CatA', 50.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'CatB', 60.0);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 150, 1, '2023-03-01', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 150, 2, '2023-03-02', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 150, 3, '2023-03-03', 10.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (4, 150, 1, '2023-03-04', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'A', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'B', 10.0);
INSERT INTO Products (product_id, category, price) VALUES (3, 'C', 10.0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 150, 1, '2023-03-01', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 150, 2, '2023-03-02', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 150, 3, '2023-03-03', 10.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (4, 150, 1, '2023-03-04', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'A', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'B', 10.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'C', 10.0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 160, 1, '2023-12-31', 10000.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Jewelry', 10000.0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 160, 1, '2023-12-31', 10000.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Jewelry', 10000.0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 170, 1, '2023-04-01', 5.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 170, 2, '2023-04-02', 5.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (3, 170, 1, '2023-04-03', 5.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (4, 170, 3, '2023-04-04', 5.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'K1', 5.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'K2', 5.0);
INSERT INTO Products (product_id, category, price) VALUES (3, 'K3', 5.0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 170, 1, '2023-04-01', 5.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 170, 2, '2023-04-02', 5.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (3, 170, 1, '2023-04-03', 5.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (4, 170, 3, '2023-04-04', 5.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'K1', 5.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'K2', 5.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'K3', 5.0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 180, 1, '2023-06-01', 20.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 180, 2, '2023-06-02', 20.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'Z', 20.0);
INSERT INTO Products (product_id, category, price) VALUES (2, 'A', 20.0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 180, 1, '2023-06-01', 20.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 180, 2, '2023-06-02', 20.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Z', 20.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'A', 20.0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (1, 190, 1, '2023-07-01', 100.0);
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (2, 190, 1, '2023-07-01', 100.0);
INSERT INTO Products (product_id, category, price) VALUES (1, 'SameDay', 100.0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (1, 190, 1, '2023-07-01', 100.0);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (2, 190, 1, '2023-07-01', 100.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'SameDay', 100.0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, product_id, transaction_date, amount) VALUES (999, 999, 99, '2023-12-31', 500.0);
INSERT INTO Products (product_id, category, price) VALUES (99, 'VIPProduct', 500.0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [product_id], [transaction_date], [amount]) VALUES (999, 999, 99, '2023-12-31', 500.0);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (99, 'VIPProduct', 500.0);
```
