---
title: "Tạo hóa đơn thanh toán"
slug: "tao-hoa-don-thanh-toan"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| price | int |

`product_id` là khóa chính (cột chứa các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa đơn giá `price` của từng sản phẩm `product_id`.

Bảng: `Purchases`

| Column Name | Type |
| :--- | :--- |
| invoice_id | int |
| product_id | int |
| quantity | int |

`(invoice_id, product_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết số lượng `quantity` của sản phẩm `product_id` được mua trong hóa đơn `invoice_id`.

Viết một giải pháp SQL để hiển thị chi tiết các sản phẩm trong **hóa đơn có tổng số tiền thanh toán cao nhất**.  
Nếu có từ hai hóa đơn trở lên cùng đạt mức tổng tiền cao nhất, hãy chọn hóa đơn có `invoice_id` nhỏ nhất.

Bảng kết quả gồm ba cột:
- `product_id`: Mã sản phẩm.
- `quantity`: Số lượng mua của sản phẩm đó trong hóa đơn được chọn.
- `price`: Tổng tiền thanh toán cho sản phẩm đó (tính bằng `quantity * unit_price`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | price |
| :--- | :--- |
| 1 | 100 |
| 2 | 200 |

Bảng `Purchases`:

| invoice_id | product_id | quantity |
| :--- | :--- | :--- |
| 1 | 1 | 2 |
| 3 | 2 | 1 |
| 2 | 2 | 3 |
| 2 | 1 | 4 |
| 4 | 1 | 10 |

#### Kết quả đầu ra (Output):

| product_id | quantity | price |
| :--- | :--- | :--- |
| 2 | 3 | 600 |
| 1 | 4 | 400 |

#### Giải thích:

- Hóa đơn 1: `2 * 100 = 200`
- Hóa đơn 2: `4 * 100 + 3 * 200 = 400 + 600 = 1000`
- Hóa đơn 3: `1 * 200 = 200`
- Hóa đơn 4: `10 * 100 = 1000`
- Cả hóa đơn 2 và 4 đều đạt tổng tiền cao nhất là 1000. Vì hóa đơn 2 có `invoice_id` nhỏ hơn (2 < 4), nên chi tiết hóa đơn 2 được chọn để hiển thị.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH InvoiceTotals AS (
    SELECT
        pu.invoice_id,
        SUM(pu.quantity * pr.price) AS total_price
    FROM Purchases pu
    JOIN Products pr ON pu.product_id = pr.product_id
    GROUP BY pu.invoice_id
    ORDER BY total_price DESC, pu.invoice_id ASC
    LIMIT 1
)
SELECT
    pu.product_id,
    pu.quantity,
    (pu.quantity * pr.price) AS price
FROM Purchases pu
JOIN Products pr ON pu.product_id = pr.product_id
JOIN InvoiceTotals it ON pu.invoice_id = it.invoice_id;
```

```sql:solution:mssql
WITH InvoiceTotals AS (
    SELECT TOP 1
        pu.[invoice_id],
        SUM(pu.[quantity] * pr.[price]) AS total_price
    FROM [Purchases] pu
    JOIN [Products] pr ON pu.[product_id] = pr.[product_id]
    GROUP BY pu.[invoice_id]
    ORDER BY total_price DESC, pu.[invoice_id] ASC
)
SELECT
    pu.[product_id],
    pu.[quantity],
    (pu.[quantity] * pr.[price]) AS price
FROM [Purchases] pu
JOIN [Products] pr ON pu.[product_id] = pr.[product_id]
JOIN InvoiceTotals it ON pu.[invoice_id] = it.[invoice_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    price INT
);

CREATE TABLE IF NOT EXISTS Purchases (
    invoice_id INT,
    product_id INT,
    quantity INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [price] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Purchases')
CREATE TABLE [Purchases] (
    [invoice_id] INT,
    [product_id] INT,
    [quantity] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Products (product_id, price) VALUES ('1', '100');
INSERT INTO Products (product_id, price) VALUES ('2', '200');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('1', '1', '2');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('3', '2', '1');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('2', '2', '3');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('2', '1', '4');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('4', '1', '10');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES ('1', '100');
INSERT INTO [Products] ([product_id], [price]) VALUES ('2', '200');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('1', '1', '2');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('3', '2', '1');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('2', '2', '3');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('2', '1', '4');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('4', '1', '10');
```

```testcase:002-sample:sample:mysql
INSERT INTO Products (product_id, price) VALUES ('1', '100');
INSERT INTO Products (product_id, price) VALUES ('1', '100');
INSERT INTO Products (product_id, price) VALUES ('2', '200');
INSERT INTO Products (product_id, price) VALUES ('2', '200');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('1', '1', '2');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('1', '1', '2');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('3', '2', '1');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('3', '2', '1');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('2', '2', '3');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('2', '2', '3');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('2', '1', '4');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('2', '1', '4');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('4', '1', '10');
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES ('4', '1', '10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES ('1', '100');
INSERT INTO [Products] ([product_id], [price]) VALUES ('1', '100');
INSERT INTO [Products] ([product_id], [price]) VALUES ('2', '200');
INSERT INTO [Products] ([product_id], [price]) VALUES ('2', '200');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('1', '1', '2');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('1', '1', '2');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('3', '2', '1');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('3', '2', '1');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('2', '2', '3');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('2', '2', '3');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('2', '1', '4');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('2', '1', '4');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('4', '1', '10');
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES ('4', '1', '10');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES ('1', '100');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES ('1', '100');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 100);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 100);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 50), (2, 50);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 2), (2, 2, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 50), (2, 50);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 2), (2, 2, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 2, 5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 2, 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 2, 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 2, 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 2, 3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 2, 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 4);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 2, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 2, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 4);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 4);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (4, 2, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (5, 2, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (4, 2, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (5, 2, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 2);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 2);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, price) VALUES (1, 30);
INSERT INTO Products (product_id, price) VALUES (2, 60);
INSERT INTO Products (product_id, price) VALUES (3, 90);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 1, 5);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 1, 3);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (2, 2, 4);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO Purchases (invoice_id, product_id, quantity) VALUES (3, 2, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [price]) VALUES (1, 30);
INSERT INTO [Products] ([product_id], [price]) VALUES (2, 60);
INSERT INTO [Products] ([product_id], [price]) VALUES (3, 90);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 1, 5);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 1, 3);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (2, 2, 4);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [Purchases] ([invoice_id], [product_id], [quantity]) VALUES (3, 2, 2);
```

