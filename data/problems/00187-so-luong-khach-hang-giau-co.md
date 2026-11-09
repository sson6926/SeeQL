---
title: "Số lượng khách hàng giàu có"
slug: "so-luong-khach-hang-giau-co"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WHERE CLAUSE", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Store`

| Column Name | Type |
| :--- | :--- |
| bill_id | int |
| customer_id | int |
| amount | int |

`bill_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã hóa đơn `bill_id`, mã khách hàng `customer_id` và số tiền thanh toán `amount` của một giao dịch tại cửa hàng.

Một khách hàng được coi là **giàu có** nếu họ có **ít nhất một hóa đơn** với số tiền thanh toán nghiêm ngặt lớn hơn 500 (`amount > 500`).

Viết một giải pháp SQL để báo cáo số lượng khách hàng giàu có.

Trả về bảng kết quả với cột `rich_count`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Store`:

| bill_id | customer_id | amount |
| :--- | :--- | :--- |
| 6 | 1 | 549 |
| 8 | 1 | 834 |
| 4 | 2 | 394 |
| 11 | 3 | 657 |
| 13 | 3 | 257 |

#### Kết quả đầu ra (Output):

| rich_count |
| :--- |
| 2 |

#### Giải thích:

- Khách hàng 1 có 2 hóa đơn với số tiền 549 và 834 (cả hai đều > 500) -> Là khách hàng giàu có.
- Khách hàng 2 chỉ có 1 hóa đơn với số tiền 394 (<= 500) -> Không phải khách hàng giàu có.
- Khách hàng 3 có hóa đơn 657 (> 500) và 257 -> Là khách hàng giàu có.
Tổng cộng có 2 khách hàng giàu có (mã 1 và 3).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT COUNT(DISTINCT customer_id) AS rich_count
FROM Store
WHERE amount > 500;
```

```sql:solution:mssql
SELECT COUNT(DISTINCT [customer_id]) AS rich_count
FROM [Store]
WHERE [amount] > 500;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Store (
    bill_id INT,
    customer_id INT,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Store')
CREATE TABLE [Store] (
    [bill_id] INT,
    [customer_id] INT,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (6, 1, 549);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (8, 1, 834);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 2, 394);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (11, 3, 657);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (13, 3, 257);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (6, 1, 549);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (8, 1, 834);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 2, 394);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (11, 3, 657);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (13, 3, 257);
```

```testcase:002-sample:sample:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 501);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 501);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 500);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 500);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 501);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 501);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 10, 600);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 10, 700);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 10, 800);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 10, 600);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 10, 700);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 10, 800);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 100);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 2, 200);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 3, 300);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 4, 400);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (5, 5, 500);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 100);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 2, 200);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 3, 300);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 4, 400);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (5, 5, 500);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 501);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 2, 502);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 3, 503);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 501);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 2, 502);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 3, 503);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 99, 1000000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 99, 1000000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 5, 50);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 5, 100);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 5, 150);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 5, 200);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (5, 5, 250);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (6, 5, 300);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (7, 5, 350);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (8, 5, 400);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (9, 5, 450);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (10, 5, 500);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 5, 50);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 5, 100);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 5, 150);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 5, 200);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (5, 5, 250);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (6, 5, 300);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (7, 5, 350);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (8, 5, 400);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (9, 5, 450);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (10, 5, 500);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 5, 50);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 5, 100);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 5, 501);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 5, 50);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 5, 100);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 5, 501);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 999999, 600);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 888888, 400);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 999999, 600);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 888888, 400);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 600);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 2, 600);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 1, 400);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 2, 400);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 600);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 2, 600);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 1, 400);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 2, 400);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 499);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 2, 500);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 3, 501);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 499);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 2, 500);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 3, 501);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 550);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 2, 450);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 3, 700);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 4, 300);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (5, 5, 900);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 550);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 2, 450);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 3, 700);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 4, 300);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (5, 5, 900);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (100, 100, 1000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (100, 100, 1000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (100, 100, 100);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (100, 100, 100);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 501);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 1, 502);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 1, 503);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 1, 504);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 501);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 1, 502);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 1, 503);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 1, 504);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (10, 42, 600);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (20, 84, 800);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (10, 42, 600);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (20, 84, 800);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 10, 777);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 20, 777);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 30, 777);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 10, 777);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 20, 777);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 30, 777);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 200);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 1, 600);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 2, 100);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 2, 200);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (5, 3, 800);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (6, 3, 900);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (7, 4, 500);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (8, 4, 500);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 200);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 1, 600);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 2, 100);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 2, 200);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (5, 3, 800);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (6, 3, 900);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (7, 4, 500);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (8, 4, 500);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 1, 500);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 1, 501);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 1, 500);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 1, 501);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Store (bill_id, customer_id, amount) VALUES (1, 101, 1200);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (2, 102, 340);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (3, 103, 500);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (4, 104, 501);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (5, 105, 9999);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (6, 101, 200);
INSERT INTO Store (bill_id, customer_id, amount) VALUES (7, 102, 499);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (1, 101, 1200);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (2, 102, 340);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (3, 103, 500);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (4, 104, 501);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (5, 105, 9999);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (6, 101, 200);
INSERT INTO [Store] ([bill_id], [customer_id], [amount]) VALUES (7, 102, 499);
```
