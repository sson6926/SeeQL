---
title: "Tìm khách hàng trong khung giờ vàng"
slug: "tim-khach-hang-trong-khung-gio-vang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["DATE TIME", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `restaurant_orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| customer_id | int |
| order_timestamp | datetime |
| order_amount | decimal |
| payment_method | varchar |
| order_rating | int |

`order_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
`payment_method` có thể là `'cash'`, `'card'`, hoặc `'app'`.  
`order_rating` nằm trong khoảng từ `1` đến `5` (là `NULL` nếu chưa được đánh giá).

Viết một giải pháp SQL để tìm các **khách hàng khung giờ vàng (golden hour customers)** - những khách hàng thường xuyên đặt món vào giờ cao điểm và đánh giá cao dịch vụ, thỏa mãn ĐỒNG THỜI các điều kiện:
- Có **ít nhất 3 đơn hàng**.
- **Ít nhất 60%** số đơn hàng được đặt trong **khung giờ vàng** (từ `11:00` đến `14:00` hoặc từ `18:00` đến `21:00`).
- **Điểm đánh giá trung bình** (cho các đơn có đánh giá) đạt **tối thiểu 4.0**, làm tròn đến `2` chữ số thập phân.
- Đã đánh giá cho **ít nhất 50%** tổng số đơn hàng của họ.

Trả về kết quả gồm `customer_id`, `total_orders`, `peak_hour_percentage`, `average_rating` sắp xếp theo `average_rating` giảm dần, sau đó theo `customer_id` giảm dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT 
    customer_id,
    COUNT(*) AS total_orders,
    ROUND(SUM(CASE WHEN (HOUR(order_timestamp) BETWEEN 11 AND 13) OR (HOUR(order_timestamp) BETWEEN 18 AND 20) THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) AS peak_hour_percentage,
    ROUND(AVG(order_rating), 2) AS average_rating
FROM restaurant_orders
GROUP BY customer_id
HAVING COUNT(*) >= 3
   AND (SUM(CASE WHEN (HOUR(order_timestamp) BETWEEN 11 AND 13) OR (HOUR(order_timestamp) BETWEEN 18 AND 20) THEN 1 ELSE 0 END) * 1.0 / COUNT(*)) >= 0.60
   AND AVG(order_rating) >= 4.0
   AND (COUNT(order_rating) * 1.0 / COUNT(*)) >= 0.50
ORDER BY average_rating DESC, customer_id DESC;
```

```sql:solution:mssql
SELECT 
    customer_id,
    COUNT(*) AS total_orders,
    ROUND(SUM(CASE WHEN (DATEPART(hour, order_timestamp) BETWEEN 11 AND 13) OR (DATEPART(hour, order_timestamp) BETWEEN 18 AND 20) THEN 1.0 ELSE 0 END) * 100.0 / COUNT(*), 2) AS peak_hour_percentage,
    ROUND(AVG(CAST(order_rating AS FLOAT)), 2) AS average_rating
FROM restaurant_orders
GROUP BY customer_id
HAVING COUNT(*) >= 3
   AND (SUM(CASE WHEN (DATEPART(hour, order_timestamp) BETWEEN 11 AND 13) OR (DATEPART(hour, order_timestamp) BETWEEN 18 AND 20) THEN 1.0 ELSE 0 END) / COUNT(*)) >= 0.60
   AND AVG(CAST(order_rating AS FLOAT)) >= 4.0
   AND (COUNT(order_rating) * 1.0 / COUNT(*)) >= 0.50
ORDER BY average_rating DESC, customer_id DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS restaurant_orders (
    order_id INT,
    customer_id INT,
    order_timestamp DATETIME,
    order_amount DECIMAL(10, 2),
    payment_method VARCHAR(10),
    order_rating INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'restaurant_orders')
CREATE TABLE [restaurant_orders] (
    [order_id] INT,
    [customer_id] INT,
    [order_timestamp] DATETIME,
    [order_amount] DECIMAL(10, 2),
    [payment_method] VARCHAR(10),
    [order_rating] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (1, 101, '2024-03-01 12:30:00', 25.50, 'card', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (2, 101, '2024-03-02 19:15:00', 32.00, 'app', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (3, 101, '2024-03-03 13:00:00', 18.00, 'card', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (4, 102, '2024-03-01 08:30:00', 12.00, 'cash', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (5, 102, '2024-03-02 09:00:00', 15.00, 'card', 3);
```

```testcase:001-sample:sample:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (1, 101, '2024-03-01 12:30:00', 25.50, 'card', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (2, 101, '2024-03-02 19:15:00', 32.00, 'app', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (3, 101, '2024-03-03 13:00:00', 18.00, 'card', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (4, 102, '2024-03-01 08:30:00', 12.00, 'cash', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (5, 102, '2024-03-02 09:00:00', 15.00, 'card', 3);
```

```testcase:002-sample:sample:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (10, 201, '2024-03-05 12:00:00', 50.00, 'card', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (11, 201, '2024-03-06 18:30:00', 60.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (12, 201, '2024-03-07 19:00:00', 45.00, 'card', 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (10, 201, '2024-03-05 12:00:00', 50.00, 'card', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (11, 201, '2024-03-06 18:30:00', 60.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (12, 201, '2024-03-07 19:00:00', 45.00, 'card', 5);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (41, 40, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (42, 40, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (43, 40, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (41, 40, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (42, 40, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (43, 40, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (51, 50, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (52, 50, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (53, 50, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (51, 50, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (52, 50, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (53, 50, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (61, 60, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (62, 60, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (63, 60, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (61, 60, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (62, 60, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (63, 60, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (71, 70, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (72, 70, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (73, 70, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (71, 70, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (72, 70, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (73, 70, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (81, 80, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (82, 80, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (83, 80, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (81, 80, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (82, 80, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (83, 80, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (91, 90, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (92, 90, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (93, 90, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (91, 90, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (92, 90, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (93, 90, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (101, 100, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (102, 100, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (103, 100, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (101, 100, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (102, 100, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (103, 100, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (111, 110, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (112, 110, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (113, 110, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (111, 110, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (112, 110, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (113, 110, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (121, 120, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (122, 120, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (123, 120, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (121, 120, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (122, 120, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (123, 120, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (131, 130, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (132, 130, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (133, 130, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (131, 130, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (132, 130, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (133, 130, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (141, 140, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (142, 140, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (143, 140, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (141, 140, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (142, 140, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (143, 140, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (151, 150, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (152, 150, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (153, 150, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (151, 150, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (152, 150, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (153, 150, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (161, 160, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (162, 160, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (163, 160, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (161, 160, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (162, 160, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (163, 160, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (171, 170, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (172, 170, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (173, 170, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (171, 170, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (172, 170, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (173, 170, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (181, 180, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (182, 180, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (183, 180, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (181, 180, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (182, 180, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (183, 180, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (191, 190, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (192, 190, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (193, 190, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (191, 190, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (192, 190, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (193, 190, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (201, 200, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (202, 200, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (203, 200, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (201, 200, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (202, 200, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (203, 200, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (211, 210, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (212, 210, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (213, 210, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (211, 210, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (212, 210, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (213, 210, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (221, 220, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (222, 220, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (223, 220, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (221, 220, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (222, 220, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (223, 220, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (231, 230, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (232, 230, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (233, 230, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (231, 230, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (232, 230, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (233, 230, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (241, 240, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (242, 240, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (243, 240, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (241, 240, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (242, 240, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (243, 240, '2024-03-03 19:30:00', 35.00, 'app', 5);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (251, 250, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (252, 250, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO restaurant_orders (order_id, customer_id, order_timestamp, order_amount, payment_method, order_rating) VALUES (253, 250, '2024-03-03 19:30:00', 35.00, 'app', 4);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (251, 250, '2024-03-01 12:00:00', 30.00, 'app', 5);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (252, 250, '2024-03-02 18:00:00', 40.00, 'card', 4);
INSERT INTO [restaurant_orders] ([order_id], [customer_id], [order_timestamp], [order_amount], [payment_method], [order_rating]) VALUES (253, 250, '2024-03-03 19:30:00', 35.00, 'app', 4);
```
