---
title: "Giá bán trung bình"
slug: "gia-ban-trung-binh"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Prices`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| start_date | date |
| end_date | date |
| price | int |

Tổ hợp `(product_id, start_date, end_date)` là khóa chính (các cột có giá trị duy nhất kết hợp) của bảng này.  
Mỗi dòng cho biết giá bán `price` của sản phẩm `product_id` trong khoảng thời gian từ `start_date` đến `end_date`.  
Đối với mỗi `product_id`, các khoảng thời gian áp dụng giá không bao giờ chồng lấn lên nhau.

Bảng: `UnitsSold`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| purchase_date | date |
| units | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng ghi nhận ngày mua hàng `purchase_date` và số lượng đơn vị sản phẩm `units` được bán ra của sản phẩm `product_id`.

Viết giải pháp SQL để tính giá bán trung bình `average_price` cho từng sản phẩm.  
`average_price` cần được làm tròn đến **2 chữ số thập phân**. Nếu một sản phẩm không bán được đơn vị nào, giá bán trung bình được tính là 0.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Prices`:

| product_id | start_date | end_date | price |
| :--- | :--- | :--- | :--- |
| 1 | 2019-02-17 | 2019-02-28 | 5 |
| 1 | 2019-03-01 | 2019-03-22 | 20 |
| 2 | 2019-02-01 | 2019-02-20 | 15 |
| 2 | 2019-02-21 | 2019-03-31 | 30 |

Bảng `UnitsSold`:

| product_id | purchase_date | units |
| :--- | :--- | :--- |
| 1 | 2019-02-25 | 100 |
| 1 | 2019-03-01 | 15 |
| 2 | 2019-02-10 | 200 |
| 2 | 2019-03-22 | 30 |

#### Kết quả đầu ra (Output):

| product_id | average_price |
| :--- | :--- |
| 1 | 6.96 |
| 2 | 16.96 |

#### Giải thích:

- Sản phẩm 1: Giá bán trung bình = ((100 * 5) + (15 * 20)) / (100 + 15) = 800 / 115 = 6.96.
- Sản phẩm 2: Giá bán trung bình = ((200 * 15) + (30 * 30)) / (200 + 30) = 3900 / 230 = 16.96.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p.product_id,
    COALESCE(ROUND(SUM(p.price * u.units) / SUM(u.units), 2), 0) AS average_price
FROM Prices p
LEFT JOIN UnitsSold u
    ON p.product_id = u.product_id
    AND u.purchase_date BETWEEN p.start_date AND p.end_date
GROUP BY p.product_id;
```

```sql:solution:mssql
SELECT
    p.[product_id],
    COALESCE(ROUND(CAST(SUM(p.[price] * u.[units]) AS FLOAT) / NULLIF(SUM(u.[units]), 0), 2), 0) AS average_price
FROM [Prices] p
LEFT JOIN [UnitsSold] u
    ON p.[product_id] = u.[product_id]
    AND u.[purchase_date] BETWEEN p.[start_date] AND p.[end_date]
GROUP BY p.[product_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Prices (
    product_id INT,
    start_date DATE,
    end_date DATE,
    price INT
);

CREATE TABLE IF NOT EXISTS UnitsSold (
    product_id INT,
    purchase_date DATE,
    units INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Prices')
CREATE TABLE [Prices] (
    [product_id] INT,
    [start_date] DATE,
    [end_date] DATE,
    [price] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'UnitsSold')
CREATE TABLE [UnitsSold] (
    [product_id] INT,
    [purchase_date] DATE,
    [units] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-02-17', '2019-02-28', '5');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-03-01', '2019-03-22', '20');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2019-02-01', '2019-02-20', '15');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2019-02-21', '2019-03-31', '30');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-02-25', '100');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-03-01', '15');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2019-02-10', '200');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2019-03-22', '30');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-02-17', '2019-02-28', 5);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-03-01', '2019-03-22', 20);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2019-02-01', '2019-02-20', 15);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2019-02-21', '2019-03-31', 30);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-02-25', 100);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-03-01', 15);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2019-02-10', 200);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2019-03-22', 30);
```

```testcase:002-sample:sample:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-02-17', '2019-02-28', '5');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-02-17', '2019-02-28', '5');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-03-01', '2019-03-22', '20');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-03-01', '2019-03-22', '20');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2019-02-01', '2019-02-20', '15');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2019-02-01', '2019-02-20', '15');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2019-02-21', '2019-03-31', '30');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2019-02-21', '2019-03-31', '30');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-02-25', '100');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-02-25', '100');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-03-01', '15');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-03-01', '15');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2019-02-10', '200');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2019-02-10', '200');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2019-03-22', '30');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2019-03-22', '30');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-02-17', '2019-02-28', 5);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-02-17', '2019-02-28', 5);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-03-01', '2019-03-22', 20);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-03-01', '2019-03-22', 20);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2019-02-01', '2019-02-20', 15);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2019-02-01', '2019-02-20', 15);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2019-02-21', '2019-03-31', 30);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2019-02-21', '2019-03-31', 30);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-02-25', 100);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-02-25', 100);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-03-01', 15);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-03-01', 15);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2019-02-10', 200);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2019-02-10', 200);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2019-03-22', 30);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2019-03-22', 30);
```

```testcase:003-sample:sample:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-02-17', '2019-02-28', '5');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-02-17', '2019-02-28', 5);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-01-01', '2019-01-31', '10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-01-01', '2019-01-31', 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-01-01', '2019-01-31', '25');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-01-01', '10');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-01-01', '2019-01-31', 25);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-01-01', 10);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-01-01', '2019-01-31', '50');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-01-31', '5');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-01-01', '2019-01-31', 50);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-01-31', 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-01-01', '2019-01-15', '10');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-01-16', '2019-01-31', '20');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-01-10', '100');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-01-01', '2019-01-15', 10);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-01-16', '2019-01-31', 20);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-01-10', 100);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2019-01-01', '2019-01-31', '10');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2019-01-01', '2019-01-31', '20');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2019-01-15', '50');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2019-01-01', '2019-01-31', 10);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2019-01-01', '2019-01-31', 20);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2019-01-15', 50);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '7');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '72');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '47');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '50');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '127');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '40');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '56');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '149');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-20', '193');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '21');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '77');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '195');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 7);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 72);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 47);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 50);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 127);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 40);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 56);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 149);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-20', 193);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 21);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 77);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 195);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '13');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '70');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '7');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '29');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '38');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '47');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '13');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 13);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 70);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 7);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 29);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 38);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 47);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 13);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '13');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '47');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '79');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '11');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '79');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '40');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '13');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '50');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '71');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-01', '2020-01-15', '43');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-16', '2020-01-31', '27');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('5', '2020-01-05', '162');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('5', '2020-01-20', '58');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 13);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 47);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 79);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 11);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 79);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 40);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 13);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 50);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 71);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-01', '2020-01-15', 43);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-16', '2020-01-31', 27);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (5, '2020-01-05', 162);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (5, '2020-01-20', 58);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '21');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '33');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '104');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '48');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '36');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '64');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '46');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '12');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '29');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 21);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 33);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 104);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 48);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 36);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 64);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 46);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 12);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 29);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '43');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '42');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '172');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '121');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '38');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '59');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '168');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '47');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '54');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '36');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 43);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 42);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 172);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 121);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 38);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 59);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 168);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 47);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 54);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 36);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '43');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '55');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '187');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '161');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '9');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '38');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '106');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-20', '79');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '25');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '43');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '137');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '5');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '45');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '44');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 43);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 55);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 187);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 161);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 9);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 38);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 106);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-20', 79);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 25);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 43);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 137);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 5);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 45);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 44);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '16');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '71');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '122');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '77');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '12');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '21');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '40');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '32');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '20');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '50');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '97');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-20', '176');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-01', '2020-01-15', '6');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-16', '2020-01-31', '73');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 16);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 71);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 122);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 77);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 12);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 21);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 40);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 32);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 20);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 50);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 97);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-20', 176);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-01', '2020-01-15', 6);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-16', '2020-01-31', 73);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '18');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '34');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '14');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '128');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '40');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '10');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '41');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '5');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '57');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '100');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-20', '152');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '12');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '12');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '94');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 18);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 34);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 14);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 128);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 40);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 10);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 41);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 5);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 57);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 100);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-20', 152);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 12);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 12);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 94);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '38');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '49');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '24');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '41');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '66');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '29');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '70');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '25');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '79');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '188');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 38);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 49);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 24);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 41);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 66);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 29);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 70);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 25);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 79);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 188);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '49');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '71');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '131');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '171');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '44');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '47');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '8');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '10');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '49');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '22');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '139');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 49);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 71);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 131);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 171);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 44);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 47);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 8);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 10);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 49);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 22);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 139);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '20');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '75');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '101');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '7');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '64');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '109');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-20', '93');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '24');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '55');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '11');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '10');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '56');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '153');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-20', '136');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-01', '2020-01-15', '25');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-16', '2020-01-31', '59');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 20);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 75);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 101);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 7);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 64);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 109);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-20', 93);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 24);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 55);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 11);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 10);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 56);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 153);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-20', 136);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-01', '2020-01-15', 25);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-16', '2020-01-31', 59);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '33');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '48');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '43');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '27');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 33);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 48);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 43);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 27);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '20');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '43');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '7');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '31');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '94');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '41');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '47');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '178');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-20', '61');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 20);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 43);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 7);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 31);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 94);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 41);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 47);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 178);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-20', 61);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '23');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '11');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '112');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '118');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '8');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '42');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '164');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '36');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '42');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '120');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '35');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '22');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-05', '198');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('4', '2020-01-20', '200');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-01', '2020-01-15', '48');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-16', '2020-01-31', '63');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('5', '2020-01-05', '152');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('5', '2020-01-20', '170');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 23);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 11);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 112);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 118);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 8);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 42);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 164);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 36);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 42);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 120);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 35);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 22);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-05', 198);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (4, '2020-01-20', 200);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-01', '2020-01-15', 48);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-16', '2020-01-31', 63);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (5, '2020-01-05', 152);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (5, '2020-01-20', 170);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '42');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '77');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '165');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-20', '133');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '20');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '37');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '44');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-20', '94');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 42);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 77);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 165);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-20', 133);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 20);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 37);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 44);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-20', 94);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-01', '2020-01-15', '37');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('1', '2020-01-16', '2020-01-31', '48');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('1', '2020-01-05', '13');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-01', '2020-01-15', '31');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('2', '2020-01-16', '2020-01-31', '72');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('2', '2020-01-05', '43');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-01', '2020-01-15', '27');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('3', '2020-01-16', '2020-01-31', '62');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('3', '2020-01-05', '30');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-01', '2020-01-15', '46');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('4', '2020-01-16', '2020-01-31', '33');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-01', '2020-01-15', '25');

INSERT INTO Prices (product_id, start_date, end_date, price) VALUES ('5', '2020-01-16', '2020-01-31', '78');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('5', '2020-01-05', '13');

INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES ('5', '2020-01-20', '64');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-01', '2020-01-15', 37);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (1, '2020-01-16', '2020-01-31', 48);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (1, '2020-01-05', 13);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-01', '2020-01-15', 31);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (2, '2020-01-16', '2020-01-31', 72);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (2, '2020-01-05', 43);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-01', '2020-01-15', 27);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (3, '2020-01-16', '2020-01-31', 62);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (3, '2020-01-05', 30);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-01', '2020-01-15', 46);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (4, '2020-01-16', '2020-01-31', 33);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-01', '2020-01-15', 25);

INSERT INTO [Prices] ([product_id], [start_date], [end_date], [price]) VALUES (5, '2020-01-16', '2020-01-31', 78);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (5, '2020-01-05', 13);

INSERT INTO [UnitsSold] ([product_id], [purchase_date], [units]) VALUES (5, '2020-01-20', 64);
```
