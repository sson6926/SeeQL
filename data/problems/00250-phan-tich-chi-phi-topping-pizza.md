---
title: "Phân tích chi phí topping pizza"
slug: "phan-tich-chi-phi-topping-pizza"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "ORDER BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Toppings`

| Column Name | Type |
| :--- | :--- |
| topping_name | varchar |
| cost | decimal |

`topping_name` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về tên loại topping `topping_name` và chi phí tương ứng `cost`.

Viết một giải pháp SQL để tính **tổng chi phí** của **tất cả các tổ hợp gồm 3 loại topping** có thể tạo thành từ danh sách các topping đã cho.  
Tổng chi phí phải được làm tròn đến `2` chữ số thập phân.

Lưu ý:
- Không bao gồm các tổ hợp có topping bị trùng lặp (ví dụ không chấp nhận `Pepperoni, Pepperoni, Onion`).
- Tên các loại topping trong mỗi tổ hợp phải được liệt kê theo **thứ tự bảng chữ cái** và cách nhau bởi dấu phẩy `,` (ví dụ `Chicken,Extra Cheese,Sausage`, không chấp nhận `Extra Cheese,Chicken,Sausage`).

Trả về bảng kết quả gồm hai cột `pizza` và `total_cost`, được sắp xếp theo `total_cost` **giảm dần**, sau đó theo `pizza` **tăng dần** (thứ tự bảng chữ cái).

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Toppings`:

| topping_name | cost |
| :--- | :--- |
| Pepperoni | 0.50 |
| Sausage | 0.70 |
| Chicken | 0.55 |
| Extra Cheese | 0.40 |

#### Kết quả đầu ra (Output):

| pizza | total_cost |
| :--- | :--- |
| Chicken,Pepperoni,Sausage | 1.75 |
| Chicken,Extra Cheese,Sausage | 1.65 |
| Extra Cheese,Pepperoni,Sausage | 1.60 |
| Chicken,Extra Cheese,Pepperoni | 1.45 |

#### Giải thích:

Có đúng 4 tổ hợp gồm 3 loại topping khác nhau:
- `Chicken,Pepperoni,Sausage`: Tổng chi phí = 0.55 + 0.50 + 0.70 = 1.75.
- `Chicken,Extra Cheese,Sausage`: Tổng chi phí = 0.55 + 0.40 + 0.70 = 1.65.
- `Extra Cheese,Pepperoni,Sausage`: Tổng chi phí = 0.40 + 0.50 + 0.70 = 1.60.
- `Chicken,Extra Cheese,Pepperoni`: Tổng chi phí = 0.55 + 0.40 + 0.50 = 1.45.
Bảng kết quả được sắp xếp theo `total_cost` giảm dần và `pizza` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    CONCAT(t1.topping_name, ',', t2.topping_name, ',', t3.topping_name) AS pizza,
    ROUND(t1.cost + t2.cost + t3.cost, 2) AS total_cost
FROM Toppings t1
JOIN Toppings t2 ON t1.topping_name < t2.topping_name
JOIN Toppings t3 ON t2.topping_name < t3.topping_name
ORDER BY total_cost DESC, pizza ASC;
```

```sql:solution:mssql
SELECT
    CONCAT(t1.[topping_name], ',', t2.[topping_name], ',', t3.[topping_name]) AS pizza,
    ROUND(t1.[cost] + t2.[cost] + t3.[cost], 2) AS total_cost
FROM [Toppings] t1
JOIN [Toppings] t2 ON t1.[topping_name] < t2.[topping_name]
JOIN [Toppings] t3 ON t2.[topping_name] < t3.[topping_name]
ORDER BY total_cost DESC, pizza ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Toppings (
    topping_name VARCHAR(100),
    cost DECIMAL(5, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Toppings')
CREATE TABLE [Toppings] (
    [topping_name] VARCHAR(100),
    [cost] DECIMAL(5, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Pepperoni', 0.50);
INSERT INTO Toppings (topping_name, cost) VALUES ('Sausage', 0.70);
INSERT INTO Toppings (topping_name, cost) VALUES ('Chicken', 0.55);
INSERT INTO Toppings (topping_name, cost) VALUES ('Extra Cheese', 0.40);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pepperoni', 0.50);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Sausage', 0.70);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Chicken', 0.55);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Extra Cheese', 0.40);
```

```testcase:002-sample:sample:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Bacon', 0.80);
INSERT INTO Toppings (topping_name, cost) VALUES ('Mushroom', 0.45);
INSERT INTO Toppings (topping_name, cost) VALUES ('Olives', 0.35);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Bacon', 0.80);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Mushroom', 0.45);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Olives', 0.35);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Ham', 0.60);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pineapple', 0.50);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Ham', 0.60);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pineapple', 0.50);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('A', 1.00);
INSERT INTO Toppings (topping_name, cost) VALUES ('B', 1.00);
INSERT INTO Toppings (topping_name, cost) VALUES ('C', 1.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('A', 1.00);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('B', 1.00);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('C', 1.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn6', 0.60);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef6', 1.10);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork6', 1.00);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion6', 0.50);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn6', 0.60);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef6', 1.10);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork6', 1.00);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion6', 0.50);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn7', 0.65);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef7', 1.15);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork7', 1.05);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion7', 0.55);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn7', 0.65);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef7', 1.15);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork7', 1.05);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion7', 0.55);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn8', 0.70);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef8', 1.20);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork8', 1.10);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion8', 0.60);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn8', 0.70);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef8', 1.20);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork8', 1.10);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion8', 0.60);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn9', 0.75);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef9', 1.25);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork9', 1.15);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion9', 0.65);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn9', 0.75);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef9', 1.25);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork9', 1.15);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion9', 0.65);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn10', 0.80);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef10', 1.30);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork10', 1.20);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion10', 0.70);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn10', 0.80);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef10', 1.30);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork10', 1.20);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion10', 0.70);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn11', 0.85);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef11', 1.35);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork11', 1.25);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion11', 0.75);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn11', 0.85);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef11', 1.35);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork11', 1.25);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion11', 0.75);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn12', 0.90);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef12', 1.40);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork12', 1.30);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion12', 0.80);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn12', 0.90);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef12', 1.40);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork12', 1.30);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion12', 0.80);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn13', 0.95);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef13', 1.45);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork13', 1.35);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion13', 0.85);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn13', 0.95);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef13', 1.45);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork13', 1.35);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion13', 0.85);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn14', 1.00);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef14', 1.50);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork14', 1.40);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion14', 0.90);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn14', 1.00);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef14', 1.50);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork14', 1.40);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion14', 0.90);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn15', 1.05);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef15', 1.55);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork15', 1.45);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion15', 0.95);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn15', 1.05);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef15', 1.55);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork15', 1.45);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion15', 0.95);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn16', 1.10);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef16', 1.60);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork16', 1.50);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion16', 1.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn16', 1.10);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef16', 1.60);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork16', 1.50);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion16', 1.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn17', 1.15);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef17', 1.65);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork17', 1.55);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion17', 1.05);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn17', 1.15);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef17', 1.65);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork17', 1.55);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion17', 1.05);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn18', 1.20);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef18', 1.70);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork18', 1.60);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion18', 1.10);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn18', 1.20);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef18', 1.70);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork18', 1.60);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion18', 1.10);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn19', 1.25);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef19', 1.75);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork19', 1.65);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion19', 1.15);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn19', 1.25);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef19', 1.75);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork19', 1.65);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion19', 1.15);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn20', 1.30);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef20', 1.80);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork20', 1.70);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion20', 1.20);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn20', 1.30);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef20', 1.80);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork20', 1.70);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion20', 1.20);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn21', 1.35);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef21', 1.85);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork21', 1.75);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion21', 1.25);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn21', 1.35);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef21', 1.85);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork21', 1.75);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion21', 1.25);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn22', 1.40);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef22', 1.90);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork22', 1.80);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion22', 1.30);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn22', 1.40);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef22', 1.90);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork22', 1.80);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion22', 1.30);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn23', 1.45);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef23', 1.95);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork23', 1.85);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion23', 1.35);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn23', 1.45);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef23', 1.95);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork23', 1.85);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion23', 1.35);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn24', 1.50);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef24', 2.00);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork24', 1.90);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion24', 1.40);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn24', 1.50);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef24', 2.00);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork24', 1.90);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion24', 1.40);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Toppings (topping_name, cost) VALUES ('Corn25', 1.55);
INSERT INTO Toppings (topping_name, cost) VALUES ('Beef25', 2.05);
INSERT INTO Toppings (topping_name, cost) VALUES ('Pork25', 1.95);
INSERT INTO Toppings (topping_name, cost) VALUES ('Onion25', 1.45);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Corn25', 1.55);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Beef25', 2.05);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Pork25', 1.95);
INSERT INTO [Toppings] ([topping_name], [cost]) VALUES ('Onion25', 1.45);
```
