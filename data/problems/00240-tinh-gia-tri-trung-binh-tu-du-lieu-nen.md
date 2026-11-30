---
title: "Tính giá trị trung bình từ dữ liệu nén"
slug: "tinh-gia-tri-trung-binh-tu-du-lieu-nen"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| item_count | int |
| order_occurrences | int |

`order_id` là khóa chính (cột chứa các giá trị duy nhất) của bảng này.  
Bảng này chứa mã đơn hàng (`order_id`), số lượng mặt hàng trong mỗi đơn (`item_count`) và số lần xuất hiện của loại đơn đó (`order_occurrences`).

Viết một giải pháp SQL để tính **số lượng mặt hàng trung bình trên mỗi đơn hàng** (`average_items_per_order`), làm tròn kết quả đến **2 chữ số thập phân**.

Công thức tính:
- Tổng số mặt hàng = `SUM(item_count * order_occurrences)`
- Tổng số đơn hàng = `SUM(order_occurrences)`
- Số lượng mặt hàng trung bình = Tổng số mặt hàng / Tổng số đơn hàng.

Trả về bảng kết quả gồm cột `average_items_per_order`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Orders`:

| order_id | item_count | order_occurrences |
| :--- | :--- | :--- |
| 10 | 1 | 500 |
| 11 | 2 | 1000 |
| 12 | 3 | 800 |
| 13 | 4 | 1000 |

#### Kết quả đầu ra (Output):

| average_items_per_order |
| :--- |
| 2.70 |

#### Giải thích:

- Tổng số mặt hàng: (1 * 500) + (2 * 1000) + (3 * 800) + (4 * 1000) = 500 + 2000 + 2400 + 4000 = 8900 mặt hàng.
- Tổng số đơn hàng: 500 + 1000 + 800 + 1000 = 3300 đơn hàng.
- Số lượng mặt hàng trung bình trên mỗi đơn là: 8900 / 3300 = 2.696969... làm tròn 2 chữ số thập phân là 2.70.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    ROUND(
        SUM(item_count * 1.0 * order_occurrences) / SUM(order_occurrences),
        2
    ) AS average_items_per_order
FROM Orders;
```

```sql:solution:mssql
SELECT
    ROUND(
        SUM(CAST([item_count] AS FLOAT) * [order_occurrences]) / SUM([order_occurrences]),
        2
    ) AS average_items_per_order
FROM [Orders];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    item_count INT,
    order_occurrences INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [item_count] INT,
    [order_occurrences] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (10, 1, 500);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (11, 2, 1000);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (12, 3, 800);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (13, 4, 1000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (10, 1, 500);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (11, 2, 1000);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (12, 3, 800);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (13, 4, 1000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 10);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 5, 100);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 5, 100);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 2, 50);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 50);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 2, 50);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 50);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 1);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 1);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 3, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 1);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 1);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 3, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 0, 2);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 1, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 0, 2);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 1, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 0, 100);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 5, 100);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 0, 100);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 5, 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1000, 1000000);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2000, 1000000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1000, 1000000);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2000, 1000000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 1000000);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 10, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 1000000);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 10, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (999999, 3, 400);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1000000, 4, 600);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (999999, 3, 400);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1000000, 4, 600);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 3, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 4, 40);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (5, 5, 50);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 3, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 4, 40);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (5, 5, 50);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 1);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 3, 100);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 4, 1000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 1);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 3, 100);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 4, 1000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 100, 50);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 100, 50);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 4, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 3, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 10);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 4, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 3, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 10);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 3, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 4, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (5, 5, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (6, 6, 10);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 3, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 4, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (5, 5, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (6, 6, 10);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 1);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 1);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 2);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 2);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 3, 50);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 3, 50);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 3, 100);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 3, 50);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 3, 50);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 3, 100);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 2, 14);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 4, 7);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 6, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 8, 13);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (5, 10, 6);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (6, 12, 19);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (7, 14, 12);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (8, 16, 5);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (9, 18, 18);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (10, 20, 11);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 2, 14);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 4, 7);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 6, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 8, 13);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (5, 10, 6);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (6, 12, 19);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (7, 14, 12);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (8, 16, 5);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (9, 18, 18);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (10, 20, 11);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 0, 50);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 100, 50);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 0, 50);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 100, 50);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 2);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 3);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 3, 5);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 4, 7);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (5, 5, 11);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (6, 6, 13);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (7, 7, 17);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 2);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 3);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 3, 5);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 4, 7);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (5, 5, 11);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (6, 6, 13);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (7, 7, 17);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 1, 199);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 2, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 1, 199);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 2, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 10, 5);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 9, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 8, 15);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 7, 20);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 10, 5);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 9, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 8, 15);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 7, 20);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 2, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 3, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 4, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 5, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (5, 1, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (6, 2, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (7, 3, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (8, 4, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (9, 5, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (10, 1, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (11, 2, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (12, 3, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (13, 4, 20);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (14, 5, 30);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (15, 1, 10);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 2, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 3, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 4, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 5, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (5, 1, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (6, 2, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (7, 3, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (8, 4, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (9, 5, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (10, 1, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (11, 2, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (12, 3, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (13, 4, 20);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (14, 5, 30);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (15, 1, 10);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (1, 2, 12);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (2, 3, 23);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (3, 4, 34);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (4, 5, 45);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (5, 6, 6);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (6, 7, 17);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (7, 1, 28);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (8, 2, 39);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (9, 3, 50);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (10, 4, 11);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (11, 5, 22);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (12, 6, 33);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (13, 7, 44);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (14, 1, 5);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (15, 2, 16);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (16, 3, 27);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (17, 4, 38);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (18, 5, 49);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (19, 6, 10);
INSERT INTO Orders (order_id, item_count, order_occurrences) VALUES (20, 7, 21);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (1, 2, 12);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (2, 3, 23);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (3, 4, 34);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (4, 5, 45);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (5, 6, 6);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (6, 7, 17);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (7, 1, 28);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (8, 2, 39);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (9, 3, 50);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (10, 4, 11);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (11, 5, 22);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (12, 6, 33);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (13, 7, 44);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (14, 1, 5);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (15, 2, 16);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (16, 3, 27);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (17, 4, 38);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (18, 5, 49);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (19, 6, 10);
INSERT INTO [Orders] ([order_id], [item_count], [order_occurrences]) VALUES (20, 7, 21);
```
