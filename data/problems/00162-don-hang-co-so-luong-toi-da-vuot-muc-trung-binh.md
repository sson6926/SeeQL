---
title: "Đơn hàng có số lượng tối đa vượt mức trung bình"
slug: "don-hang-co-so-luong-toi-da-vuot-muc-trung-binh"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `OrdersDetails`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| product_id | int |
| quantity | int |

`(order_id, product_id)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này.  
Mỗi đơn hàng có thể chứa nhiều sản phẩm khác nhau, mỗi dòng biểu thị số lượng `quantity` của một sản phẩm `product_id` trong đơn hàng `order_id`.

Một trang thương mại điện tử muốn tìm các **đơn hàng mất cân bằng** (imbalanced orders).  
Một đơn hàng được coi là **mất cân bằng** nếu số lượng **tối đa** (maximum quantity) của một sản phẩm bất kỳ trong đơn hàng đó **lớn hơn nghiêm ngặt** số lượng **trung bình** (average quantity) của **tất cả các đơn hàng** (kể cả chính nó).

Trong đó:
- **Số lượng trung bình** của một đơn hàng = `(tổng số lượng tất cả các sản phẩm trong đơn) / (số lượng loại sản phẩm khác nhau trong đơn)`.
- **Số lượng tối đa** của một đơn hàng = Số lượng `quantity` lớn nhất của một sản phẩm bất kỳ trong đơn hàng đó.

Viết giải pháp SQL để tìm `order_id` của tất cả các đơn hàng mất cân bằng.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `OrdersDetails`:

| order_id | product_id | quantity |
| :--- | :--- | :--- |
| 1 | 1 | 12 |
| 1 | 2 | 10 |
| 1 | 3 | 15 |
| 2 | 1 | 8 |
| 2 | 4 | 4 |
| 2 | 5 | 6 |
| 3 | 3 | 5 |
| 3 | 4 | 18 |
| 4 | 5 | 2 |
| 4 | 6 | 8 |
| 5 | 7 | 9 |
| 5 | 8 | 9 |
| 3 | 9 | 20 |
| 2 | 9 | 4 |

#### Kết quả đầu ra (Output):

| order_id |
| :--- |
| 1 |
| 3 |

#### Giải thích:

Số lượng trung bình của mỗi đơn hàng:
- `order_id = 1`: (12 + 10 + 15) / 3 = 12.333333
- `order_id = 2`: (8 + 4 + 6 + 4) / 4 = 5.5
- `order_id = 3`: (5 + 18 + 20) / 3 = 14.333333
- `order_id = 4`: (2 + 8) / 2 = 5.0
- `order_id = 5`: (9 + 9) / 2 = 9.0

Số lượng trung bình lớn nhất trong tất cả các đơn hàng là `14.333333` (thuộc đơn hàng 3).

Số lượng tối đa của mỗi đơn hàng:
- `order_id = 1`: max(12, 10, 15) = 15
- `order_id = 2`: max(8, 4, 6, 4) = 8
- `order_id = 3`: max(5, 18, 20) = 20
- `order_id = 4`: max(2, 8) = 8
- `order_id = 5`: max(9, 9) = 9

Đơn hàng 1 (max = 15) và đơn hàng 3 (max = 20) có số lượng tối đa lớn hơn nghiêm ngặt mức trung bình cao nhất (14.333333), do đó chúng là các đơn hàng mất cân bằng.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Stats AS (
    SELECT
        order_id,
        MAX(quantity) AS max_quantity,
        AVG(quantity * 1.0) AS avg_quantity
    FROM OrdersDetails
    GROUP BY order_id
)
SELECT order_id
FROM Stats
WHERE max_quantity > (SELECT MAX(avg_quantity) FROM Stats);
```

```sql:solution:mssql
WITH Stats AS (
    SELECT
        [order_id],
        MAX([quantity]) AS max_quantity,
        AVG(CAST([quantity] AS FLOAT)) AS avg_quantity
    FROM [OrdersDetails]
    GROUP BY [order_id]
)
SELECT [order_id]
FROM Stats
WHERE max_quantity > (SELECT MAX(avg_quantity) FROM Stats);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS OrdersDetails (
    order_id INT,
    product_id INT,
    quantity INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'OrdersDetails')
CREATE TABLE [OrdersDetails] (
    [order_id] INT,
    [product_id] INT,
    [quantity] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '12');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '10');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '4', '4');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '5', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '5', '2');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '6', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '7', '9');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '8', '9');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '9', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '9', '4');
```

```testcase:001-sample:sample:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '12');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '10');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '4', '4');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '5', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '5', '2');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '6', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '7', '9');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '8', '9');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '9', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '9', '4');
```

```testcase:002-sample:sample:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '10');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '10');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '10');
```

```testcase:003-sample:sample:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '50');
```

```testcase:003-sample:sample:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '50');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '16');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '10');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '4', '4');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '3', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '4', '30');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '1', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '1', '21');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '16');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '10');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '4', '4');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '3', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '4', '30');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '1', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '1', '21');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '14');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '2');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '28');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '4', '1');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '14');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '2');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '28');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '4', '1');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '24');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '15');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '24');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '15');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '9');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '29');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '27');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '9');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '27');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '4', '22');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '9');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '29');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '27');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '9');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '27');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '4', '22');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '27');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '9');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '19');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '12');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '3', '29');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '27');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '9');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '19');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '12');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '3', '29');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '14');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '29');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '4', '16');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '10');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '30');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '9');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '4', '28');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '19');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '3', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '1', '4');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '2', '26');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '14');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '29');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '4', '16');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '10');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '30');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '9');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '4', '28');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '19');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '3', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '1', '4');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '2', '26');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '24');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '4', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '30');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '9');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '28');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '1', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '2', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '3', '19');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '4', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '1', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '2', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '3', '21');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '24');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '4', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '30');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '9');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '28');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '1', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '2', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '3', '19');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '4', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '1', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '2', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '3', '21');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '29');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '4', '14');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '14');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '29');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '4', '14');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '14');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '4', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '27');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '3');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '14');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '4', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '27');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '3');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '14');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '4');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '14');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '12');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '16');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '30');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '4');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '14');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '12');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '16');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '30');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '14');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '19');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '28');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '27');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '16');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '2');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '3', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '4', '18');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '14');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '19');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '28');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '27');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '16');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '2');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '3', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '4', '18');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '3');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '4', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '12');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '3', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '1', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '2', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '3', '26');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '3');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '4', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '12');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '3', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '1', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '2', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '3', '26');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '30');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '4', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '4', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '16');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '4', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '1', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '2', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '1', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '2', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '3', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '4', '13');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '30');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '4', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '4', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '16');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '4', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '1', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '2', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '1', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '2', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '3', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '4', '13');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '18');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '18');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '10');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '4', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '27');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '10');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '4', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '27');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '26');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '4', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '12');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '11');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '4');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '16');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '26');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '4', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '12');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '11');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '4');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '16');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '1');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '12');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '27');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '29');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '23');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '28');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '10');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '13');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '1');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '12');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '27');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '29');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '23');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '28');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '10');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '13');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '3', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '25');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '13');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '4');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '4', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '12');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '2');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '1', '20');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '2', '16');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '3', '14');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '3', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '25');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '13');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '4');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '4', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '12');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '2');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '1', '20');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '2', '16');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '3', '14');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '30');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '2');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '24');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '2');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '3', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '1', '24');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '2', '15');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '3', '21');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('4', '4', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '1', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '2', '14');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('5', '3', '19');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '1', '29');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '2', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('6', '3', '18');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('7', '1', '1');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '30');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '2');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '24');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '2');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '3', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '1', '24');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '2', '15');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '3', '21');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('4', '4', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '1', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '2', '14');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('5', '3', '19');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '1', '29');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '2', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('6', '3', '18');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('7', '1', '1');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '100');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '17');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '3', '24');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '100');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '17');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '3', '24');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '1', '5');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('1', '2', '22');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '1', '7');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('2', '2', '6');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '1', '8');
INSERT INTO OrdersDetails (order_id, product_id, quantity) VALUES ('3', '2', '16');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '1', '5');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('1', '2', '22');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '1', '7');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('2', '2', '6');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '1', '8');
INSERT INTO [OrdersDetails] ([order_id], [product_id], [quantity]) VALUES ('3', '2', '16');
```
