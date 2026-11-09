---
title: "Tính tổng số đơn hàng trong mỗi khoảng thời gian"
slug: "tinh-tong-so-don-hang-trong-moi-khoang-thoi-gian"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| minute | int |
| order_count | int |

`minute` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về phút (`minute`) và số lượng đơn hàng nhận được trong phút đó (`order_count`). Tổng số dòng luôn là một bội số của 6.

Viết một giải pháp SQL để tính tổng số đơn hàng (`total_orders`) trong mỗi khoảng thời gian (`interval`).  
Mỗi khoảng thời gian bao gồm liên tiếp `6` phút:
- Phút `1` đến `6` thuộc khoảng thời gian `1`.
- Phút `7` đến `12` thuộc khoảng thời gian `2`, và cứ thế tiếp tục.

Trả về bảng kết quả gồm `interval_no` và `total_orders`, được sắp xếp theo `interval_no` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Orders`:

| minute | order_count |
| :--- | :--- |
| 1 | 0 |
| 2 | 2 |
| 3 | 4 |
| 4 | 6 |
| 5 | 1 |
| 6 | 4 |
| 7 | 1 |
| 8 | 2 |
| 9 | 4 |
| 10 | 1 |
| 11 | 4 |
| 12 | 6 |

#### Kết quả đầu ra (Output):

| interval_no | total_orders |
| :--- | :--- |
| 1 | 17 |
| 2 | 18 |

#### Giải thích:

- Khoảng 1 bao gồm các phút từ 1 đến 6: Tổng số đơn là 0 + 2 + 4 + 6 + 1 + 4 = 17.
- Khoảng 2 bao gồm các phút từ 7 đến 12: Tổng số đơn là 1 + 2 + 4 + 1 + 4 + 6 = 18.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    CEILING(minute / 6.0) AS interval_no,
    SUM(order_count) AS total_orders
FROM Orders
GROUP BY CEILING(minute / 6.0)
ORDER BY interval_no ASC;
```

```sql:solution:mssql
SELECT
    CEILING(minute / 6.0) AS interval_no,
    SUM(order_count) AS total_orders
FROM [Orders]
GROUP BY CEILING(minute / 6.0)
ORDER BY interval_no ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Orders (
    minute INT,
    order_count INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [minute] INT,
    [order_count] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 0);
INSERT INTO Orders (minute, order_count) VALUES (2, 2);
INSERT INTO Orders (minute, order_count) VALUES (3, 4);
INSERT INTO Orders (minute, order_count) VALUES (4, 6);
INSERT INTO Orders (minute, order_count) VALUES (5, 1);
INSERT INTO Orders (minute, order_count) VALUES (6, 4);
INSERT INTO Orders (minute, order_count) VALUES (7, 1);
INSERT INTO Orders (minute, order_count) VALUES (8, 2);
INSERT INTO Orders (minute, order_count) VALUES (9, 4);
INSERT INTO Orders (minute, order_count) VALUES (10, 1);
INSERT INTO Orders (minute, order_count) VALUES (11, 4);
INSERT INTO Orders (minute, order_count) VALUES (12, 6);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 6);
```

```testcase:002-sample:sample:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 10);
INSERT INTO Orders (minute, order_count) VALUES (2, 10);
INSERT INTO Orders (minute, order_count) VALUES (3, 10);
INSERT INTO Orders (minute, order_count) VALUES (4, 10);
INSERT INTO Orders (minute, order_count) VALUES (5, 10);
INSERT INTO Orders (minute, order_count) VALUES (6, 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 10);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 0);
INSERT INTO Orders (minute, order_count) VALUES (2, 0);
INSERT INTO Orders (minute, order_count) VALUES (3, 0);
INSERT INTO Orders (minute, order_count) VALUES (4, 0);
INSERT INTO Orders (minute, order_count) VALUES (5, 0);
INSERT INTO Orders (minute, order_count) VALUES (6, 0);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 0);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 1000000);
INSERT INTO Orders (minute, order_count) VALUES (2, 1000000);
INSERT INTO Orders (minute, order_count) VALUES (3, 1000000);
INSERT INTO Orders (minute, order_count) VALUES (4, 1000000);
INSERT INTO Orders (minute, order_count) VALUES (5, 1000000);
INSERT INTO Orders (minute, order_count) VALUES (6, 1000000);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 1000000);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 1000000);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 1000000);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 1000000);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 1000000);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 1000000);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 1);
INSERT INTO Orders (minute, order_count) VALUES (2, 2);
INSERT INTO Orders (minute, order_count) VALUES (3, 3);
INSERT INTO Orders (minute, order_count) VALUES (4, 4);
INSERT INTO Orders (minute, order_count) VALUES (5, 5);
INSERT INTO Orders (minute, order_count) VALUES (6, 6);
INSERT INTO Orders (minute, order_count) VALUES (7, 7);
INSERT INTO Orders (minute, order_count) VALUES (8, 8);
INSERT INTO Orders (minute, order_count) VALUES (9, 9);
INSERT INTO Orders (minute, order_count) VALUES (10, 10);
INSERT INTO Orders (minute, order_count) VALUES (11, 11);
INSERT INTO Orders (minute, order_count) VALUES (12, 12);
INSERT INTO Orders (minute, order_count) VALUES (13, 13);
INSERT INTO Orders (minute, order_count) VALUES (14, 14);
INSERT INTO Orders (minute, order_count) VALUES (15, 15);
INSERT INTO Orders (minute, order_count) VALUES (16, 16);
INSERT INTO Orders (minute, order_count) VALUES (17, 17);
INSERT INTO Orders (minute, order_count) VALUES (18, 18);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 11);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 12);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 13);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 14);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 15);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 16);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 17);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 18);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 5);
INSERT INTO Orders (minute, order_count) VALUES (2, 5);
INSERT INTO Orders (minute, order_count) VALUES (3, 5);
INSERT INTO Orders (minute, order_count) VALUES (4, 5);
INSERT INTO Orders (minute, order_count) VALUES (5, 5);
INSERT INTO Orders (minute, order_count) VALUES (6, 5);
INSERT INTO Orders (minute, order_count) VALUES (7, 5);
INSERT INTO Orders (minute, order_count) VALUES (8, 5);
INSERT INTO Orders (minute, order_count) VALUES (9, 5);
INSERT INTO Orders (minute, order_count) VALUES (10, 5);
INSERT INTO Orders (minute, order_count) VALUES (11, 5);
INSERT INTO Orders (minute, order_count) VALUES (12, 5);
INSERT INTO Orders (minute, order_count) VALUES (13, 5);
INSERT INTO Orders (minute, order_count) VALUES (14, 5);
INSERT INTO Orders (minute, order_count) VALUES (15, 5);
INSERT INTO Orders (minute, order_count) VALUES (16, 5);
INSERT INTO Orders (minute, order_count) VALUES (17, 5);
INSERT INTO Orders (minute, order_count) VALUES (18, 5);
INSERT INTO Orders (minute, order_count) VALUES (19, 5);
INSERT INTO Orders (minute, order_count) VALUES (20, 5);
INSERT INTO Orders (minute, order_count) VALUES (21, 5);
INSERT INTO Orders (minute, order_count) VALUES (22, 5);
INSERT INTO Orders (minute, order_count) VALUES (23, 5);
INSERT INTO Orders (minute, order_count) VALUES (24, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 1);
INSERT INTO Orders (minute, order_count) VALUES (2, 0);
INSERT INTO Orders (minute, order_count) VALUES (3, 1);
INSERT INTO Orders (minute, order_count) VALUES (4, 0);
INSERT INTO Orders (minute, order_count) VALUES (5, 1);
INSERT INTO Orders (minute, order_count) VALUES (6, 0);
INSERT INTO Orders (minute, order_count) VALUES (7, 1);
INSERT INTO Orders (minute, order_count) VALUES (8, 0);
INSERT INTO Orders (minute, order_count) VALUES (9, 1);
INSERT INTO Orders (minute, order_count) VALUES (10, 0);
INSERT INTO Orders (minute, order_count) VALUES (11, 1);
INSERT INTO Orders (minute, order_count) VALUES (12, 0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (6, 1);
INSERT INTO Orders (minute, order_count) VALUES (1, 5);
INSERT INTO Orders (minute, order_count) VALUES (3, 2);
INSERT INTO Orders (minute, order_count) VALUES (5, 4);
INSERT INTO Orders (minute, order_count) VALUES (2, 3);
INSERT INTO Orders (minute, order_count) VALUES (4, 6);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 6);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 3);
INSERT INTO Orders (minute, order_count) VALUES (2, 6);
INSERT INTO Orders (minute, order_count) VALUES (3, 9);
INSERT INTO Orders (minute, order_count) VALUES (4, 2);
INSERT INTO Orders (minute, order_count) VALUES (5, 5);
INSERT INTO Orders (minute, order_count) VALUES (6, 8);
INSERT INTO Orders (minute, order_count) VALUES (7, 1);
INSERT INTO Orders (minute, order_count) VALUES (8, 4);
INSERT INTO Orders (minute, order_count) VALUES (9, 7);
INSERT INTO Orders (minute, order_count) VALUES (10, 0);
INSERT INTO Orders (minute, order_count) VALUES (11, 3);
INSERT INTO Orders (minute, order_count) VALUES (12, 6);
INSERT INTO Orders (minute, order_count) VALUES (13, 9);
INSERT INTO Orders (minute, order_count) VALUES (14, 2);
INSERT INTO Orders (minute, order_count) VALUES (15, 5);
INSERT INTO Orders (minute, order_count) VALUES (16, 8);
INSERT INTO Orders (minute, order_count) VALUES (17, 1);
INSERT INTO Orders (minute, order_count) VALUES (18, 4);
INSERT INTO Orders (minute, order_count) VALUES (19, 7);
INSERT INTO Orders (minute, order_count) VALUES (20, 0);
INSERT INTO Orders (minute, order_count) VALUES (21, 3);
INSERT INTO Orders (minute, order_count) VALUES (22, 6);
INSERT INTO Orders (minute, order_count) VALUES (23, 9);
INSERT INTO Orders (minute, order_count) VALUES (24, 2);
INSERT INTO Orders (minute, order_count) VALUES (25, 5);
INSERT INTO Orders (minute, order_count) VALUES (26, 8);
INSERT INTO Orders (minute, order_count) VALUES (27, 1);
INSERT INTO Orders (minute, order_count) VALUES (28, 4);
INSERT INTO Orders (minute, order_count) VALUES (29, 7);
INSERT INTO Orders (minute, order_count) VALUES (30, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 10);
INSERT INTO Orders (minute, order_count) VALUES (2, 10);
INSERT INTO Orders (minute, order_count) VALUES (3, 10);
INSERT INTO Orders (minute, order_count) VALUES (4, 10);
INSERT INTO Orders (minute, order_count) VALUES (5, 10);
INSERT INTO Orders (minute, order_count) VALUES (6, 10);
INSERT INTO Orders (minute, order_count) VALUES (7, 10);
INSERT INTO Orders (minute, order_count) VALUES (8, 10);
INSERT INTO Orders (minute, order_count) VALUES (9, 10);
INSERT INTO Orders (minute, order_count) VALUES (10, 10);
INSERT INTO Orders (minute, order_count) VALUES (11, 10);
INSERT INTO Orders (minute, order_count) VALUES (12, 10);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 10);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 0);
INSERT INTO Orders (minute, order_count) VALUES (2, 0);
INSERT INTO Orders (minute, order_count) VALUES (3, 0);
INSERT INTO Orders (minute, order_count) VALUES (4, 0);
INSERT INTO Orders (minute, order_count) VALUES (5, 0);
INSERT INTO Orders (minute, order_count) VALUES (6, 999);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 999);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 2);
INSERT INTO Orders (minute, order_count) VALUES (2, 4);
INSERT INTO Orders (minute, order_count) VALUES (3, 6);
INSERT INTO Orders (minute, order_count) VALUES (4, 8);
INSERT INTO Orders (minute, order_count) VALUES (5, 10);
INSERT INTO Orders (minute, order_count) VALUES (6, 12);
INSERT INTO Orders (minute, order_count) VALUES (7, 14);
INSERT INTO Orders (minute, order_count) VALUES (8, 16);
INSERT INTO Orders (minute, order_count) VALUES (9, 18);
INSERT INTO Orders (minute, order_count) VALUES (10, 20);
INSERT INTO Orders (minute, order_count) VALUES (11, 22);
INSERT INTO Orders (minute, order_count) VALUES (12, 24);
INSERT INTO Orders (minute, order_count) VALUES (13, 26);
INSERT INTO Orders (minute, order_count) VALUES (14, 28);
INSERT INTO Orders (minute, order_count) VALUES (15, 30);
INSERT INTO Orders (minute, order_count) VALUES (16, 32);
INSERT INTO Orders (minute, order_count) VALUES (17, 34);
INSERT INTO Orders (minute, order_count) VALUES (18, 36);
INSERT INTO Orders (minute, order_count) VALUES (19, 38);
INSERT INTO Orders (minute, order_count) VALUES (20, 40);
INSERT INTO Orders (minute, order_count) VALUES (21, 42);
INSERT INTO Orders (minute, order_count) VALUES (22, 44);
INSERT INTO Orders (minute, order_count) VALUES (23, 46);
INSERT INTO Orders (minute, order_count) VALUES (24, 48);
INSERT INTO Orders (minute, order_count) VALUES (25, 50);
INSERT INTO Orders (minute, order_count) VALUES (26, 52);
INSERT INTO Orders (minute, order_count) VALUES (27, 54);
INSERT INTO Orders (minute, order_count) VALUES (28, 56);
INSERT INTO Orders (minute, order_count) VALUES (29, 58);
INSERT INTO Orders (minute, order_count) VALUES (30, 60);
INSERT INTO Orders (minute, order_count) VALUES (31, 62);
INSERT INTO Orders (minute, order_count) VALUES (32, 64);
INSERT INTO Orders (minute, order_count) VALUES (33, 66);
INSERT INTO Orders (minute, order_count) VALUES (34, 68);
INSERT INTO Orders (minute, order_count) VALUES (35, 70);
INSERT INTO Orders (minute, order_count) VALUES (36, 72);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 12);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 14);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 16);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 18);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 20);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 22);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 24);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 26);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 28);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 30);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 32);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 34);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 36);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 38);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 40);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 42);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 44);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 46);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 48);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 50);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 52);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 54);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 56);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 58);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 60);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (31, 62);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (32, 64);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (33, 66);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (34, 68);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (35, 70);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (36, 72);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 2);
INSERT INTO Orders (minute, order_count) VALUES (2, 3);
INSERT INTO Orders (minute, order_count) VALUES (3, 5);
INSERT INTO Orders (minute, order_count) VALUES (4, 7);
INSERT INTO Orders (minute, order_count) VALUES (5, 11);
INSERT INTO Orders (minute, order_count) VALUES (6, 13);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 11);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 13);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 6);
INSERT INTO Orders (minute, order_count) VALUES (2, 5);
INSERT INTO Orders (minute, order_count) VALUES (3, 4);
INSERT INTO Orders (minute, order_count) VALUES (4, 3);
INSERT INTO Orders (minute, order_count) VALUES (5, 2);
INSERT INTO Orders (minute, order_count) VALUES (6, 1);
INSERT INTO Orders (minute, order_count) VALUES (7, 1);
INSERT INTO Orders (minute, order_count) VALUES (8, 2);
INSERT INTO Orders (minute, order_count) VALUES (9, 3);
INSERT INTO Orders (minute, order_count) VALUES (10, 4);
INSERT INTO Orders (minute, order_count) VALUES (11, 5);
INSERT INTO Orders (minute, order_count) VALUES (12, 6);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 6);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 2);
INSERT INTO Orders (minute, order_count) VALUES (2, 3);
INSERT INTO Orders (minute, order_count) VALUES (3, 4);
INSERT INTO Orders (minute, order_count) VALUES (4, 5);
INSERT INTO Orders (minute, order_count) VALUES (5, 6);
INSERT INTO Orders (minute, order_count) VALUES (6, 7);
INSERT INTO Orders (minute, order_count) VALUES (7, 1);
INSERT INTO Orders (minute, order_count) VALUES (8, 2);
INSERT INTO Orders (minute, order_count) VALUES (9, 3);
INSERT INTO Orders (minute, order_count) VALUES (10, 4);
INSERT INTO Orders (minute, order_count) VALUES (11, 5);
INSERT INTO Orders (minute, order_count) VALUES (12, 6);
INSERT INTO Orders (minute, order_count) VALUES (13, 7);
INSERT INTO Orders (minute, order_count) VALUES (14, 1);
INSERT INTO Orders (minute, order_count) VALUES (15, 2);
INSERT INTO Orders (minute, order_count) VALUES (16, 3);
INSERT INTO Orders (minute, order_count) VALUES (17, 4);
INSERT INTO Orders (minute, order_count) VALUES (18, 5);
INSERT INTO Orders (minute, order_count) VALUES (19, 6);
INSERT INTO Orders (minute, order_count) VALUES (20, 7);
INSERT INTO Orders (minute, order_count) VALUES (21, 1);
INSERT INTO Orders (minute, order_count) VALUES (22, 2);
INSERT INTO Orders (minute, order_count) VALUES (23, 3);
INSERT INTO Orders (minute, order_count) VALUES (24, 4);
INSERT INTO Orders (minute, order_count) VALUES (25, 5);
INSERT INTO Orders (minute, order_count) VALUES (26, 6);
INSERT INTO Orders (minute, order_count) VALUES (27, 7);
INSERT INTO Orders (minute, order_count) VALUES (28, 1);
INSERT INTO Orders (minute, order_count) VALUES (29, 2);
INSERT INTO Orders (minute, order_count) VALUES (30, 3);
INSERT INTO Orders (minute, order_count) VALUES (31, 4);
INSERT INTO Orders (minute, order_count) VALUES (32, 5);
INSERT INTO Orders (minute, order_count) VALUES (33, 6);
INSERT INTO Orders (minute, order_count) VALUES (34, 7);
INSERT INTO Orders (minute, order_count) VALUES (35, 1);
INSERT INTO Orders (minute, order_count) VALUES (36, 2);
INSERT INTO Orders (minute, order_count) VALUES (37, 3);
INSERT INTO Orders (minute, order_count) VALUES (38, 4);
INSERT INTO Orders (minute, order_count) VALUES (39, 5);
INSERT INTO Orders (minute, order_count) VALUES (40, 6);
INSERT INTO Orders (minute, order_count) VALUES (41, 7);
INSERT INTO Orders (minute, order_count) VALUES (42, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (31, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (32, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (33, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (34, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (35, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (36, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (37, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (38, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (39, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (40, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (41, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (42, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 1);
INSERT INTO Orders (minute, order_count) VALUES (2, 1);
INSERT INTO Orders (minute, order_count) VALUES (3, 1);
INSERT INTO Orders (minute, order_count) VALUES (4, 1);
INSERT INTO Orders (minute, order_count) VALUES (5, 1);
INSERT INTO Orders (minute, order_count) VALUES (6, 100);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 100);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 10);
INSERT INTO Orders (minute, order_count) VALUES (2, 10);
INSERT INTO Orders (minute, order_count) VALUES (3, 10);
INSERT INTO Orders (minute, order_count) VALUES (4, 10);
INSERT INTO Orders (minute, order_count) VALUES (5, 10);
INSERT INTO Orders (minute, order_count) VALUES (6, 10);
INSERT INTO Orders (minute, order_count) VALUES (7, 10);
INSERT INTO Orders (minute, order_count) VALUES (8, 10);
INSERT INTO Orders (minute, order_count) VALUES (9, 10);
INSERT INTO Orders (minute, order_count) VALUES (10, 10);
INSERT INTO Orders (minute, order_count) VALUES (11, 10);
INSERT INTO Orders (minute, order_count) VALUES (12, 10);
INSERT INTO Orders (minute, order_count) VALUES (13, 10);
INSERT INTO Orders (minute, order_count) VALUES (14, 10);
INSERT INTO Orders (minute, order_count) VALUES (15, 10);
INSERT INTO Orders (minute, order_count) VALUES (16, 10);
INSERT INTO Orders (minute, order_count) VALUES (17, 10);
INSERT INTO Orders (minute, order_count) VALUES (18, 10);
INSERT INTO Orders (minute, order_count) VALUES (19, 10);
INSERT INTO Orders (minute, order_count) VALUES (20, 10);
INSERT INTO Orders (minute, order_count) VALUES (21, 10);
INSERT INTO Orders (minute, order_count) VALUES (22, 10);
INSERT INTO Orders (minute, order_count) VALUES (23, 10);
INSERT INTO Orders (minute, order_count) VALUES (24, 10);
INSERT INTO Orders (minute, order_count) VALUES (25, 10);
INSERT INTO Orders (minute, order_count) VALUES (26, 10);
INSERT INTO Orders (minute, order_count) VALUES (27, 10);
INSERT INTO Orders (minute, order_count) VALUES (28, 10);
INSERT INTO Orders (minute, order_count) VALUES (29, 10);
INSERT INTO Orders (minute, order_count) VALUES (30, 10);
INSERT INTO Orders (minute, order_count) VALUES (31, 10);
INSERT INTO Orders (minute, order_count) VALUES (32, 10);
INSERT INTO Orders (minute, order_count) VALUES (33, 10);
INSERT INTO Orders (minute, order_count) VALUES (34, 10);
INSERT INTO Orders (minute, order_count) VALUES (35, 10);
INSERT INTO Orders (minute, order_count) VALUES (36, 10);
INSERT INTO Orders (minute, order_count) VALUES (37, 10);
INSERT INTO Orders (minute, order_count) VALUES (38, 10);
INSERT INTO Orders (minute, order_count) VALUES (39, 10);
INSERT INTO Orders (minute, order_count) VALUES (40, 10);
INSERT INTO Orders (minute, order_count) VALUES (41, 10);
INSERT INTO Orders (minute, order_count) VALUES (42, 10);
INSERT INTO Orders (minute, order_count) VALUES (43, 10);
INSERT INTO Orders (minute, order_count) VALUES (44, 10);
INSERT INTO Orders (minute, order_count) VALUES (45, 10);
INSERT INTO Orders (minute, order_count) VALUES (46, 10);
INSERT INTO Orders (minute, order_count) VALUES (47, 10);
INSERT INTO Orders (minute, order_count) VALUES (48, 10);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (31, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (32, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (33, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (34, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (35, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (36, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (37, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (38, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (39, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (40, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (41, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (42, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (43, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (44, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (45, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (46, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (47, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (48, 10);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 0);
INSERT INTO Orders (minute, order_count) VALUES (2, 0);
INSERT INTO Orders (minute, order_count) VALUES (3, 0);
INSERT INTO Orders (minute, order_count) VALUES (4, 0);
INSERT INTO Orders (minute, order_count) VALUES (5, 0);
INSERT INTO Orders (minute, order_count) VALUES (6, 0);
INSERT INTO Orders (minute, order_count) VALUES (7, 10);
INSERT INTO Orders (minute, order_count) VALUES (8, 10);
INSERT INTO Orders (minute, order_count) VALUES (9, 10);
INSERT INTO Orders (minute, order_count) VALUES (10, 10);
INSERT INTO Orders (minute, order_count) VALUES (11, 10);
INSERT INTO Orders (minute, order_count) VALUES (12, 10);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 10);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 1);
INSERT INTO Orders (minute, order_count) VALUES (2, 2);
INSERT INTO Orders (minute, order_count) VALUES (3, 3);
INSERT INTO Orders (minute, order_count) VALUES (4, 4);
INSERT INTO Orders (minute, order_count) VALUES (5, 0);
INSERT INTO Orders (minute, order_count) VALUES (6, 1);
INSERT INTO Orders (minute, order_count) VALUES (7, 2);
INSERT INTO Orders (minute, order_count) VALUES (8, 3);
INSERT INTO Orders (minute, order_count) VALUES (9, 4);
INSERT INTO Orders (minute, order_count) VALUES (10, 0);
INSERT INTO Orders (minute, order_count) VALUES (11, 1);
INSERT INTO Orders (minute, order_count) VALUES (12, 2);
INSERT INTO Orders (minute, order_count) VALUES (13, 3);
INSERT INTO Orders (minute, order_count) VALUES (14, 4);
INSERT INTO Orders (minute, order_count) VALUES (15, 0);
INSERT INTO Orders (minute, order_count) VALUES (16, 1);
INSERT INTO Orders (minute, order_count) VALUES (17, 2);
INSERT INTO Orders (minute, order_count) VALUES (18, 3);
INSERT INTO Orders (minute, order_count) VALUES (19, 4);
INSERT INTO Orders (minute, order_count) VALUES (20, 0);
INSERT INTO Orders (minute, order_count) VALUES (21, 1);
INSERT INTO Orders (minute, order_count) VALUES (22, 2);
INSERT INTO Orders (minute, order_count) VALUES (23, 3);
INSERT INTO Orders (minute, order_count) VALUES (24, 4);
INSERT INTO Orders (minute, order_count) VALUES (25, 0);
INSERT INTO Orders (minute, order_count) VALUES (26, 1);
INSERT INTO Orders (minute, order_count) VALUES (27, 2);
INSERT INTO Orders (minute, order_count) VALUES (28, 3);
INSERT INTO Orders (minute, order_count) VALUES (29, 4);
INSERT INTO Orders (minute, order_count) VALUES (30, 0);
INSERT INTO Orders (minute, order_count) VALUES (31, 1);
INSERT INTO Orders (minute, order_count) VALUES (32, 2);
INSERT INTO Orders (minute, order_count) VALUES (33, 3);
INSERT INTO Orders (minute, order_count) VALUES (34, 4);
INSERT INTO Orders (minute, order_count) VALUES (35, 0);
INSERT INTO Orders (minute, order_count) VALUES (36, 1);
INSERT INTO Orders (minute, order_count) VALUES (37, 2);
INSERT INTO Orders (minute, order_count) VALUES (38, 3);
INSERT INTO Orders (minute, order_count) VALUES (39, 4);
INSERT INTO Orders (minute, order_count) VALUES (40, 0);
INSERT INTO Orders (minute, order_count) VALUES (41, 1);
INSERT INTO Orders (minute, order_count) VALUES (42, 2);
INSERT INTO Orders (minute, order_count) VALUES (43, 3);
INSERT INTO Orders (minute, order_count) VALUES (44, 4);
INSERT INTO Orders (minute, order_count) VALUES (45, 0);
INSERT INTO Orders (minute, order_count) VALUES (46, 1);
INSERT INTO Orders (minute, order_count) VALUES (47, 2);
INSERT INTO Orders (minute, order_count) VALUES (48, 3);
INSERT INTO Orders (minute, order_count) VALUES (49, 4);
INSERT INTO Orders (minute, order_count) VALUES (50, 0);
INSERT INTO Orders (minute, order_count) VALUES (51, 1);
INSERT INTO Orders (minute, order_count) VALUES (52, 2);
INSERT INTO Orders (minute, order_count) VALUES (53, 3);
INSERT INTO Orders (minute, order_count) VALUES (54, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (31, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (32, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (33, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (34, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (35, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (36, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (37, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (38, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (39, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (40, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (41, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (42, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (43, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (44, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (45, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (46, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (47, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (48, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (49, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (50, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (51, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (52, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (53, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (54, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 0);
INSERT INTO Orders (minute, order_count) VALUES (2, 0);
INSERT INTO Orders (minute, order_count) VALUES (3, 0);
INSERT INTO Orders (minute, order_count) VALUES (4, 0);
INSERT INTO Orders (minute, order_count) VALUES (5, 0);
INSERT INTO Orders (minute, order_count) VALUES (6, 0);
INSERT INTO Orders (minute, order_count) VALUES (7, 50);
INSERT INTO Orders (minute, order_count) VALUES (8, 0);
INSERT INTO Orders (minute, order_count) VALUES (9, 0);
INSERT INTO Orders (minute, order_count) VALUES (10, 0);
INSERT INTO Orders (minute, order_count) VALUES (11, 0);
INSERT INTO Orders (minute, order_count) VALUES (12, 0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 50);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 2);
INSERT INTO Orders (minute, order_count) VALUES (2, 3);
INSERT INTO Orders (minute, order_count) VALUES (3, 4);
INSERT INTO Orders (minute, order_count) VALUES (4, 5);
INSERT INTO Orders (minute, order_count) VALUES (5, 6);
INSERT INTO Orders (minute, order_count) VALUES (6, 7);
INSERT INTO Orders (minute, order_count) VALUES (7, 8);
INSERT INTO Orders (minute, order_count) VALUES (8, 9);
INSERT INTO Orders (minute, order_count) VALUES (9, 10);
INSERT INTO Orders (minute, order_count) VALUES (10, 1);
INSERT INTO Orders (minute, order_count) VALUES (11, 2);
INSERT INTO Orders (minute, order_count) VALUES (12, 3);
INSERT INTO Orders (minute, order_count) VALUES (13, 4);
INSERT INTO Orders (minute, order_count) VALUES (14, 5);
INSERT INTO Orders (minute, order_count) VALUES (15, 6);
INSERT INTO Orders (minute, order_count) VALUES (16, 7);
INSERT INTO Orders (minute, order_count) VALUES (17, 8);
INSERT INTO Orders (minute, order_count) VALUES (18, 9);
INSERT INTO Orders (minute, order_count) VALUES (19, 10);
INSERT INTO Orders (minute, order_count) VALUES (20, 1);
INSERT INTO Orders (minute, order_count) VALUES (21, 2);
INSERT INTO Orders (minute, order_count) VALUES (22, 3);
INSERT INTO Orders (minute, order_count) VALUES (23, 4);
INSERT INTO Orders (minute, order_count) VALUES (24, 5);
INSERT INTO Orders (minute, order_count) VALUES (25, 6);
INSERT INTO Orders (minute, order_count) VALUES (26, 7);
INSERT INTO Orders (minute, order_count) VALUES (27, 8);
INSERT INTO Orders (minute, order_count) VALUES (28, 9);
INSERT INTO Orders (minute, order_count) VALUES (29, 10);
INSERT INTO Orders (minute, order_count) VALUES (30, 1);
INSERT INTO Orders (minute, order_count) VALUES (31, 2);
INSERT INTO Orders (minute, order_count) VALUES (32, 3);
INSERT INTO Orders (minute, order_count) VALUES (33, 4);
INSERT INTO Orders (minute, order_count) VALUES (34, 5);
INSERT INTO Orders (minute, order_count) VALUES (35, 6);
INSERT INTO Orders (minute, order_count) VALUES (36, 7);
INSERT INTO Orders (minute, order_count) VALUES (37, 8);
INSERT INTO Orders (minute, order_count) VALUES (38, 9);
INSERT INTO Orders (minute, order_count) VALUES (39, 10);
INSERT INTO Orders (minute, order_count) VALUES (40, 1);
INSERT INTO Orders (minute, order_count) VALUES (41, 2);
INSERT INTO Orders (minute, order_count) VALUES (42, 3);
INSERT INTO Orders (minute, order_count) VALUES (43, 4);
INSERT INTO Orders (minute, order_count) VALUES (44, 5);
INSERT INTO Orders (minute, order_count) VALUES (45, 6);
INSERT INTO Orders (minute, order_count) VALUES (46, 7);
INSERT INTO Orders (minute, order_count) VALUES (47, 8);
INSERT INTO Orders (minute, order_count) VALUES (48, 9);
INSERT INTO Orders (minute, order_count) VALUES (49, 10);
INSERT INTO Orders (minute, order_count) VALUES (50, 1);
INSERT INTO Orders (minute, order_count) VALUES (51, 2);
INSERT INTO Orders (minute, order_count) VALUES (52, 3);
INSERT INTO Orders (minute, order_count) VALUES (53, 4);
INSERT INTO Orders (minute, order_count) VALUES (54, 5);
INSERT INTO Orders (minute, order_count) VALUES (55, 6);
INSERT INTO Orders (minute, order_count) VALUES (56, 7);
INSERT INTO Orders (minute, order_count) VALUES (57, 8);
INSERT INTO Orders (minute, order_count) VALUES (58, 9);
INSERT INTO Orders (minute, order_count) VALUES (59, 10);
INSERT INTO Orders (minute, order_count) VALUES (60, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (31, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (32, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (33, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (34, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (35, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (36, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (37, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (38, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (39, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (40, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (41, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (42, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (43, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (44, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (45, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (46, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (47, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (48, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (49, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (50, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (51, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (52, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (53, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (54, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (55, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (56, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (57, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (58, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (59, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (60, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (12, 10);
INSERT INTO Orders (minute, order_count) VALUES (11, 10);
INSERT INTO Orders (minute, order_count) VALUES (10, 10);
INSERT INTO Orders (minute, order_count) VALUES (9, 10);
INSERT INTO Orders (minute, order_count) VALUES (8, 10);
INSERT INTO Orders (minute, order_count) VALUES (7, 10);
INSERT INTO Orders (minute, order_count) VALUES (6, 10);
INSERT INTO Orders (minute, order_count) VALUES (5, 10);
INSERT INTO Orders (minute, order_count) VALUES (4, 10);
INSERT INTO Orders (minute, order_count) VALUES (3, 10);
INSERT INTO Orders (minute, order_count) VALUES (2, 10);
INSERT INTO Orders (minute, order_count) VALUES (1, 10);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 10);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 1);
INSERT INTO Orders (minute, order_count) VALUES (2, 2);
INSERT INTO Orders (minute, order_count) VALUES (3, 4);
INSERT INTO Orders (minute, order_count) VALUES (4, 8);
INSERT INTO Orders (minute, order_count) VALUES (5, 16);
INSERT INTO Orders (minute, order_count) VALUES (6, 32);
INSERT INTO Orders (minute, order_count) VALUES (7, 64);
INSERT INTO Orders (minute, order_count) VALUES (8, 128);
INSERT INTO Orders (minute, order_count) VALUES (9, 256);
INSERT INTO Orders (minute, order_count) VALUES (10, 512);
INSERT INTO Orders (minute, order_count) VALUES (11, 1024);
INSERT INTO Orders (minute, order_count) VALUES (12, 2048);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 16);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 32);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 64);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 128);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 256);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 512);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 1024);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 2048);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 1);
INSERT INTO Orders (minute, order_count) VALUES (2, 2);
INSERT INTO Orders (minute, order_count) VALUES (3, 3);
INSERT INTO Orders (minute, order_count) VALUES (4, 4);
INSERT INTO Orders (minute, order_count) VALUES (5, 5);
INSERT INTO Orders (minute, order_count) VALUES (6, 0);
INSERT INTO Orders (minute, order_count) VALUES (7, 1);
INSERT INTO Orders (minute, order_count) VALUES (8, 2);
INSERT INTO Orders (minute, order_count) VALUES (9, 3);
INSERT INTO Orders (minute, order_count) VALUES (10, 4);
INSERT INTO Orders (minute, order_count) VALUES (11, 5);
INSERT INTO Orders (minute, order_count) VALUES (12, 0);
INSERT INTO Orders (minute, order_count) VALUES (13, 1);
INSERT INTO Orders (minute, order_count) VALUES (14, 2);
INSERT INTO Orders (minute, order_count) VALUES (15, 3);
INSERT INTO Orders (minute, order_count) VALUES (16, 4);
INSERT INTO Orders (minute, order_count) VALUES (17, 5);
INSERT INTO Orders (minute, order_count) VALUES (18, 0);
INSERT INTO Orders (minute, order_count) VALUES (19, 1);
INSERT INTO Orders (minute, order_count) VALUES (20, 2);
INSERT INTO Orders (minute, order_count) VALUES (21, 3);
INSERT INTO Orders (minute, order_count) VALUES (22, 4);
INSERT INTO Orders (minute, order_count) VALUES (23, 5);
INSERT INTO Orders (minute, order_count) VALUES (24, 0);
INSERT INTO Orders (minute, order_count) VALUES (25, 1);
INSERT INTO Orders (minute, order_count) VALUES (26, 2);
INSERT INTO Orders (minute, order_count) VALUES (27, 3);
INSERT INTO Orders (minute, order_count) VALUES (28, 4);
INSERT INTO Orders (minute, order_count) VALUES (29, 5);
INSERT INTO Orders (minute, order_count) VALUES (30, 0);
INSERT INTO Orders (minute, order_count) VALUES (31, 1);
INSERT INTO Orders (minute, order_count) VALUES (32, 2);
INSERT INTO Orders (minute, order_count) VALUES (33, 3);
INSERT INTO Orders (minute, order_count) VALUES (34, 4);
INSERT INTO Orders (minute, order_count) VALUES (35, 5);
INSERT INTO Orders (minute, order_count) VALUES (36, 0);
INSERT INTO Orders (minute, order_count) VALUES (37, 1);
INSERT INTO Orders (minute, order_count) VALUES (38, 2);
INSERT INTO Orders (minute, order_count) VALUES (39, 3);
INSERT INTO Orders (minute, order_count) VALUES (40, 4);
INSERT INTO Orders (minute, order_count) VALUES (41, 5);
INSERT INTO Orders (minute, order_count) VALUES (42, 0);
INSERT INTO Orders (minute, order_count) VALUES (43, 1);
INSERT INTO Orders (minute, order_count) VALUES (44, 2);
INSERT INTO Orders (minute, order_count) VALUES (45, 3);
INSERT INTO Orders (minute, order_count) VALUES (46, 4);
INSERT INTO Orders (minute, order_count) VALUES (47, 5);
INSERT INTO Orders (minute, order_count) VALUES (48, 0);
INSERT INTO Orders (minute, order_count) VALUES (49, 1);
INSERT INTO Orders (minute, order_count) VALUES (50, 2);
INSERT INTO Orders (minute, order_count) VALUES (51, 3);
INSERT INTO Orders (minute, order_count) VALUES (52, 4);
INSERT INTO Orders (minute, order_count) VALUES (53, 5);
INSERT INTO Orders (minute, order_count) VALUES (54, 0);
INSERT INTO Orders (minute, order_count) VALUES (55, 1);
INSERT INTO Orders (minute, order_count) VALUES (56, 2);
INSERT INTO Orders (minute, order_count) VALUES (57, 3);
INSERT INTO Orders (minute, order_count) VALUES (58, 4);
INSERT INTO Orders (minute, order_count) VALUES (59, 5);
INSERT INTO Orders (minute, order_count) VALUES (60, 0);
INSERT INTO Orders (minute, order_count) VALUES (61, 1);
INSERT INTO Orders (minute, order_count) VALUES (62, 2);
INSERT INTO Orders (minute, order_count) VALUES (63, 3);
INSERT INTO Orders (minute, order_count) VALUES (64, 4);
INSERT INTO Orders (minute, order_count) VALUES (65, 5);
INSERT INTO Orders (minute, order_count) VALUES (66, 0);
INSERT INTO Orders (minute, order_count) VALUES (67, 1);
INSERT INTO Orders (minute, order_count) VALUES (68, 2);
INSERT INTO Orders (minute, order_count) VALUES (69, 3);
INSERT INTO Orders (minute, order_count) VALUES (70, 4);
INSERT INTO Orders (minute, order_count) VALUES (71, 5);
INSERT INTO Orders (minute, order_count) VALUES (72, 0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (31, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (32, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (33, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (34, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (35, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (36, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (37, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (38, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (39, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (40, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (41, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (42, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (43, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (44, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (45, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (46, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (47, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (48, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (49, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (50, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (51, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (52, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (53, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (54, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (55, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (56, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (57, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (58, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (59, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (60, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (61, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (62, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (63, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (64, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (65, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (66, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (67, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (68, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (69, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (70, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (71, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (72, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Orders (minute, order_count) VALUES (1, 17);
INSERT INTO Orders (minute, order_count) VALUES (2, 3);
INSERT INTO Orders (minute, order_count) VALUES (3, 20);
INSERT INTO Orders (minute, order_count) VALUES (4, 6);
INSERT INTO Orders (minute, order_count) VALUES (5, 23);
INSERT INTO Orders (minute, order_count) VALUES (6, 9);
INSERT INTO Orders (minute, order_count) VALUES (7, 26);
INSERT INTO Orders (minute, order_count) VALUES (8, 12);
INSERT INTO Orders (minute, order_count) VALUES (9, 29);
INSERT INTO Orders (minute, order_count) VALUES (10, 15);
INSERT INTO Orders (minute, order_count) VALUES (11, 1);
INSERT INTO Orders (minute, order_count) VALUES (12, 18);
INSERT INTO Orders (minute, order_count) VALUES (13, 4);
INSERT INTO Orders (minute, order_count) VALUES (14, 21);
INSERT INTO Orders (minute, order_count) VALUES (15, 7);
INSERT INTO Orders (minute, order_count) VALUES (16, 24);
INSERT INTO Orders (minute, order_count) VALUES (17, 10);
INSERT INTO Orders (minute, order_count) VALUES (18, 27);
INSERT INTO Orders (minute, order_count) VALUES (19, 13);
INSERT INTO Orders (minute, order_count) VALUES (20, 30);
INSERT INTO Orders (minute, order_count) VALUES (21, 16);
INSERT INTO Orders (minute, order_count) VALUES (22, 2);
INSERT INTO Orders (minute, order_count) VALUES (23, 19);
INSERT INTO Orders (minute, order_count) VALUES (24, 5);
INSERT INTO Orders (minute, order_count) VALUES (25, 22);
INSERT INTO Orders (minute, order_count) VALUES (26, 8);
INSERT INTO Orders (minute, order_count) VALUES (27, 25);
INSERT INTO Orders (minute, order_count) VALUES (28, 11);
INSERT INTO Orders (minute, order_count) VALUES (29, 28);
INSERT INTO Orders (minute, order_count) VALUES (30, 14);
INSERT INTO Orders (minute, order_count) VALUES (31, 0);
INSERT INTO Orders (minute, order_count) VALUES (32, 17);
INSERT INTO Orders (minute, order_count) VALUES (33, 3);
INSERT INTO Orders (minute, order_count) VALUES (34, 20);
INSERT INTO Orders (minute, order_count) VALUES (35, 6);
INSERT INTO Orders (minute, order_count) VALUES (36, 23);
INSERT INTO Orders (minute, order_count) VALUES (37, 9);
INSERT INTO Orders (minute, order_count) VALUES (38, 26);
INSERT INTO Orders (minute, order_count) VALUES (39, 12);
INSERT INTO Orders (minute, order_count) VALUES (40, 29);
INSERT INTO Orders (minute, order_count) VALUES (41, 15);
INSERT INTO Orders (minute, order_count) VALUES (42, 1);
INSERT INTO Orders (minute, order_count) VALUES (43, 18);
INSERT INTO Orders (minute, order_count) VALUES (44, 4);
INSERT INTO Orders (minute, order_count) VALUES (45, 21);
INSERT INTO Orders (minute, order_count) VALUES (46, 7);
INSERT INTO Orders (minute, order_count) VALUES (47, 24);
INSERT INTO Orders (minute, order_count) VALUES (48, 10);
INSERT INTO Orders (minute, order_count) VALUES (49, 27);
INSERT INTO Orders (minute, order_count) VALUES (50, 13);
INSERT INTO Orders (minute, order_count) VALUES (51, 30);
INSERT INTO Orders (minute, order_count) VALUES (52, 16);
INSERT INTO Orders (minute, order_count) VALUES (53, 2);
INSERT INTO Orders (minute, order_count) VALUES (54, 19);
INSERT INTO Orders (minute, order_count) VALUES (55, 5);
INSERT INTO Orders (minute, order_count) VALUES (56, 22);
INSERT INTO Orders (minute, order_count) VALUES (57, 8);
INSERT INTO Orders (minute, order_count) VALUES (58, 25);
INSERT INTO Orders (minute, order_count) VALUES (59, 11);
INSERT INTO Orders (minute, order_count) VALUES (60, 28);
INSERT INTO Orders (minute, order_count) VALUES (61, 14);
INSERT INTO Orders (minute, order_count) VALUES (62, 0);
INSERT INTO Orders (minute, order_count) VALUES (63, 17);
INSERT INTO Orders (minute, order_count) VALUES (64, 3);
INSERT INTO Orders (minute, order_count) VALUES (65, 20);
INSERT INTO Orders (minute, order_count) VALUES (66, 6);
INSERT INTO Orders (minute, order_count) VALUES (67, 23);
INSERT INTO Orders (minute, order_count) VALUES (68, 9);
INSERT INTO Orders (minute, order_count) VALUES (69, 26);
INSERT INTO Orders (minute, order_count) VALUES (70, 12);
INSERT INTO Orders (minute, order_count) VALUES (71, 29);
INSERT INTO Orders (minute, order_count) VALUES (72, 15);
INSERT INTO Orders (minute, order_count) VALUES (73, 1);
INSERT INTO Orders (minute, order_count) VALUES (74, 18);
INSERT INTO Orders (minute, order_count) VALUES (75, 4);
INSERT INTO Orders (minute, order_count) VALUES (76, 21);
INSERT INTO Orders (minute, order_count) VALUES (77, 7);
INSERT INTO Orders (minute, order_count) VALUES (78, 24);
INSERT INTO Orders (minute, order_count) VALUES (79, 10);
INSERT INTO Orders (minute, order_count) VALUES (80, 27);
INSERT INTO Orders (minute, order_count) VALUES (81, 13);
INSERT INTO Orders (minute, order_count) VALUES (82, 30);
INSERT INTO Orders (minute, order_count) VALUES (83, 16);
INSERT INTO Orders (minute, order_count) VALUES (84, 2);
INSERT INTO Orders (minute, order_count) VALUES (85, 19);
INSERT INTO Orders (minute, order_count) VALUES (86, 5);
INSERT INTO Orders (minute, order_count) VALUES (87, 22);
INSERT INTO Orders (minute, order_count) VALUES (88, 8);
INSERT INTO Orders (minute, order_count) VALUES (89, 25);
INSERT INTO Orders (minute, order_count) VALUES (90, 11);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Orders] ([minute], [order_count]) VALUES (1, 17);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (2, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (3, 20);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (4, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (5, 23);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (6, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (7, 26);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (8, 12);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (9, 29);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (10, 15);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (11, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (12, 18);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (13, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (14, 21);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (15, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (16, 24);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (17, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (18, 27);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (19, 13);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (20, 30);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (21, 16);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (22, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (23, 19);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (24, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (25, 22);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (26, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (27, 25);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (28, 11);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (29, 28);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (30, 14);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (31, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (32, 17);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (33, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (34, 20);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (35, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (36, 23);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (37, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (38, 26);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (39, 12);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (40, 29);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (41, 15);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (42, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (43, 18);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (44, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (45, 21);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (46, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (47, 24);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (48, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (49, 27);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (50, 13);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (51, 30);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (52, 16);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (53, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (54, 19);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (55, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (56, 22);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (57, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (58, 25);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (59, 11);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (60, 28);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (61, 14);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (62, 0);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (63, 17);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (64, 3);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (65, 20);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (66, 6);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (67, 23);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (68, 9);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (69, 26);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (70, 12);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (71, 29);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (72, 15);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (73, 1);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (74, 18);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (75, 4);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (76, 21);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (77, 7);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (78, 24);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (79, 10);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (80, 27);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (81, 13);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (82, 30);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (83, 16);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (84, 2);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (85, 19);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (86, 5);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (87, 22);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (88, 8);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (89, 25);
INSERT INTO [Orders] ([minute], [order_count]) VALUES (90, 11);
```
