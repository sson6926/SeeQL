---
title: "Bỏ đơn hàng loại 1 cho khách hàng có đơn hàng loại 0"
slug: "bo-don-hang-loai-1-cho-khach-hang-co-don-hang-loai-0"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| customer_id | int |
| order_type | int |

`order_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã đơn hàng `order_id`, mã khách hàng `customer_id` và loại đơn hàng `order_type` (nhận giá trị là `0` hoặc `1`).

Viết một giải pháp SQL để lọc dữ liệu bảng `Orders` theo quy tắc sau:
- Nếu một khách hàng có **ít nhất một đơn hàng loại 0** (`order_type = 0`), hãy **loại bỏ tất cả các đơn hàng loại 1** (`order_type = 1`) của khách hàng đó.
- Ngược lại, nếu khách hàng không có bất kỳ đơn hàng loại 0 nào, hãy giữ lại tất cả các đơn hàng loại 1 của họ.
- Tất cả các đơn hàng loại 0 của mọi khách hàng luôn được giữ lại.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Orders`:

| order_id | customer_id | order_type |
| :--- | :--- | :--- |
| 1 | 1 | 0 |
| 2 | 1 | 0 |
| 11 | 2 | 0 |
| 12 | 2 | 1 |
| 21 | 3 | 1 |
| 22 | 3 | 1 |
| 31 | 4 | 1 |
| 32 | 4 | 1 |

#### Kết quả đầu ra (Output):

| order_id | customer_id | order_type |
| :--- | :--- | :--- |
| 1 | 1 | 0 |
| 2 | 1 | 0 |
| 11 | 2 | 0 |
| 21 | 3 | 1 |
| 22 | 3 | 1 |
| 31 | 4 | 1 |
| 32 | 4 | 1 |

#### Giải thích:

- Khách hàng 1 chỉ có các đơn hàng loại 0 -> Giữ lại tất cả (đơn 1, 2).
- Khách hàng 2 có cả đơn hàng loại 0 (đơn 11) và loại 1 (đơn 12) -> Bỏ đơn hàng loại 1 (đơn 12), chỉ giữ lại đơn hàng loại 0 (đơn 11).
- Khách hàng 3 và 4 chỉ có các đơn hàng loại 1 (không có đơn loại 0) -> Giữ lại tất cả các đơn hàng loại 1 của họ.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT order_id, customer_id, order_type
FROM Orders
WHERE order_type = 0
   OR customer_id NOT IN (
       SELECT customer_id FROM Orders WHERE order_type = 0
   );
```

```sql:solution:mssql
SELECT [order_id], [customer_id], [order_type]
FROM [Orders]
WHERE [order_type] = 0
   OR [customer_id] NOT IN (
       SELECT [customer_id] FROM [Orders] WHERE [order_type] = 0
   );
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    customer_id INT,
    order_type INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [customer_id] INT,
    [order_type] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (11, 2, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (12, 2, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (21, 3, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (22, 3, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (31, 4, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (32, 4, 1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (11, 2, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (12, 2, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (21, 3, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (22, 3, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (31, 4, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (32, 4, 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 1, 0);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 1, 0);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 10, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 20, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 30, 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 10, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 20, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 30, 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 10, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 20, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 30, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 10, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 20, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 30, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 1, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 1, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 2, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 2, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 2, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 2, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (999999, 888888, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (999998, 888888, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (999999, 888888, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (999998, 888888, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 2, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 3, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 4, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (5, 5, 0);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 2, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 3, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 4, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (5, 5, 0);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (100, 5, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (50, 5, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (10, 5, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (100, 5, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (50, 5, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (10, 5, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 10, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 20, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 10, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 20, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 7, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 7, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 7, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 7, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (5, 7, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 7, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 7, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 7, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 7, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (5, 7, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 8, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 8, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 8, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 8, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (5, 8, 0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 8, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 8, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 8, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 8, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (5, 8, 0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 2, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 3, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (5, 4, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (6, 5, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (7, 5, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (8, 6, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (9, 7, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (10, 8, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 2, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 3, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (5, 4, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (6, 5, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (7, 5, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (8, 6, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (9, 7, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (10, 8, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 9, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 9, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 9, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 9, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (5, 9, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (6, 9, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 9, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 9, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 9, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 9, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (5, 9, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (6, 9, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 9, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 9, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 9, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 9, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (5, 9, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (6, 9, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 9, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 9, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 9, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 9, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (5, 9, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (6, 9, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, -1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, -1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, -2, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, -1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, -1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, -2, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 5, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 6, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 5, 0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 5, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 6, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 5, 0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 2, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (4, 2, 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 2, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (4, 2, 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 100, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 200, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 300, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 100, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 200, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 300, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1, 100, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (2, 200, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (3, 300, 0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1, 100, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (2, 200, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (3, 300, 0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1000001, 1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1000002, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (1000003, 2, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1000001, 1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1000002, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (1000003, 2, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (10, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (11, 1, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (12, 1, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (20, 2, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (21, 2, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (30, 3, 0);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (40, 4, 1);
INSERT INTO Orders (order_id, customer_id, order_type) VALUES (41, 4, 0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (10, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (11, 1, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (12, 1, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (20, 2, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (21, 2, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (30, 3, 0);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (40, 4, 1);
INSERT INTO [Orders] ([order_id], [customer_id], [order_type]) VALUES (41, 4, 0);
```
