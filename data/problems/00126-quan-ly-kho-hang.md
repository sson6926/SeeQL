---
title: "Quản lý kho hàng"
slug: "quan-ly-kho-hang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION", "MATH"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Warehouse`

| Column Name | Type |
| :--- | :--- |
| name | varchar |
| product_id | int |
| units | int |

`(name, product_id)` là khóa chính (sự kết hợp của các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này lưu thông tin về số lượng (`units`) của một sản phẩm trong từng nhà kho.

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |
| Width | int |
| Length | int |
| Height | int |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin kích thước về chiều rộng (`Width`), chiều dài (`Length`), và chiều cao (`Height`) theo đơn vị feet của từng sản phẩm.

Thể tích của một kiện sản phẩm được tính theo công thức:  
$$\text{Thể tích} = \text{Width} \times \text{Length} \times \text{Height}$$

Viết giải pháp SQL để báo cáo tổng thể tích (feet khối) của tất cả các sản phẩm được lưu trữ trong mỗi nhà kho.

Trả về bảng kết quả theo **thứ tự bất kỳ** gồm: `warehouse_name` và `volume`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Warehouse`:

| name | product_id | units |
| :--- | :--- | :--- |
| LCHouse1 | 1 | 1 |
| LCHouse1 | 2 | 10 |
| LCHouse1 | 3 | 5 |
| LCHouse2 | 1 | 2 |
| LCHouse2 | 2 | 2 |
| LCHouse3 | 4 | 1 |

Bảng `Products`:

| product_id | product_name | Width | Length | Height |
| :--- | :--- | :--- | :--- | :--- |
| 1 | LC-TV | 5 | 50 | 40 |
| 2 | LC-KeyChain | 5 | 5 | 5 |
| 3 | LC-Phone | 2 | 10 | 10 |
| 4 | LC-T-Shirt | 4 | 10 | 20 |

#### Kết quả đầu ra (Output):

| warehouse_name | volume |
| :--- | :--- |
| LCHouse1 | 12250 |
| LCHouse2 | 20250 |
| LCHouse3 | 800 |

#### Giải thích:

- Thể tích của các sản phẩm:
  - LC-TV (ID 1): $5 \times 50 \times 40 = 10000$
  - LC-KeyChain (ID 2): $5 \times 5 \times 5 = 125$
  - LC-Phone (ID 3): $2 \times 10 \times 10 = 200$
  - LC-T-Shirt (ID 4): $4 \times 10 \times 20 = 800$
- Tổng thể tích trong từng kho:
  - LCHouse1: $(1 \times 10000) + (10 \times 125) + (5 \times 200) = 10000 + 1250 + 1000 = 12250$.
  - LCHouse2: $(2 \times 10000) + (2 \times 125) = 20000 + 250 = 20250$.
  - LCHouse3: $(1 \times 800) = 800$.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    w.name AS warehouse_name,
    SUM(w.units * p.Width * p.Length * p.Height) AS volume
FROM Warehouse w
JOIN Products p ON w.product_id = p.product_id
GROUP BY w.name;
```

```sql:solution:mssql
SELECT
    w.[name] AS warehouse_name,
    SUM(w.[units] * p.[Width] * p.[Length] * p.[Height]) AS volume
FROM [Warehouse] w
JOIN [Products] p ON w.[product_id] = p.[product_id]
GROUP BY w.[name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Warehouse (
    name VARCHAR(50),
    product_id INT,
    units INT
);

CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    product_name VARCHAR(50),
    Width INT,
    Length INT,
    Height INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Warehouse')
CREATE TABLE [Warehouse] (
    [name] VARCHAR(50),
    [product_id] INT,
    [units] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [product_name] VARCHAR(50),
    [Width] INT,
    [Length] INT,
    [Height] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Warehouse (name, product_id, units) values ('LCHouse1', '1', '1');

insert into Warehouse (name, product_id, units) values ('LCHouse1', '2', '10');

insert into Warehouse (name, product_id, units) values ('LCHouse1', '3', '5');

insert into Warehouse (name, product_id, units) values ('LCHouse2', '1', '2');

insert into Warehouse (name, product_id, units) values ('LCHouse2', '2', '2');

insert into Warehouse (name, product_id, units) values ('LCHouse3', '4', '1');

insert into Products (product_id, product_name, Width, Length, Height) values ('1', 'LC-TV', '5', '50', '40');

insert into Products (product_id, product_name, Width, Length, Height) values ('2', 'LC-KeyChain', '5', '5', '5');

insert into Products (product_id, product_name, Width, Length, Height) values ('3', 'LC-Phone', '2', '10', '10');

insert into Products (product_id, product_name, Width, Length, Height) values ('4', 'LC-T-Shirt', '4', '10', '20');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '1', '1');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '2', '10');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '3', '5');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse2', '1', '2');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse2', '2', '2');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse3', '4', '1');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('1', 'LC-TV', '5', '50', '40');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('2', 'LC-KeyChain', '5', '5', '5');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('3', 'LC-Phone', '2', '10', '10');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('4', 'LC-T-Shirt', '4', '10', '20');
```

```testcase:002-sample:sample:mysql
insert into Warehouse (name, product_id, units) values ('LCHouse1', '1', '1');

insert into Warehouse (name, product_id, units) values ('LCHouse1', '1', '1');

insert into Warehouse (name, product_id, units) values ('LCHouse1', '2', '10');

insert into Warehouse (name, product_id, units) values ('LCHouse1', '2', '10');

insert into Warehouse (name, product_id, units) values ('LCHouse1', '3', '5');

insert into Warehouse (name, product_id, units) values ('LCHouse1', '3', '5');

insert into Warehouse (name, product_id, units) values ('LCHouse2', '1', '2');

insert into Warehouse (name, product_id, units) values ('LCHouse2', '1', '2');

insert into Warehouse (name, product_id, units) values ('LCHouse2', '2', '2');

insert into Warehouse (name, product_id, units) values ('LCHouse2', '2', '2');

insert into Warehouse (name, product_id, units) values ('LCHouse3', '4', '1');

insert into Warehouse (name, product_id, units) values ('LCHouse3', '4', '1');

insert into Products (product_id, product_name, Width, Length, Height) values ('1', 'LC-TV', '5', '50', '40');

insert into Products (product_id, product_name, Width, Length, Height) values ('1', 'LC-TV', '5', '50', '40');

insert into Products (product_id, product_name, Width, Length, Height) values ('2', 'LC-KeyChain', '5', '5', '5');

insert into Products (product_id, product_name, Width, Length, Height) values ('2', 'LC-KeyChain', '5', '5', '5');

insert into Products (product_id, product_name, Width, Length, Height) values ('3', 'LC-Phone', '2', '10', '10');

insert into Products (product_id, product_name, Width, Length, Height) values ('3', 'LC-Phone', '2', '10', '10');

insert into Products (product_id, product_name, Width, Length, Height) values ('4', 'LC-T-Shirt', '4', '10', '20');

insert into Products (product_id, product_name, Width, Length, Height) values ('4', 'LC-T-Shirt', '4', '10', '20');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '1', '1');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '1', '1');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '2', '10');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '2', '10');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '3', '5');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '3', '5');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse2', '1', '2');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse2', '1', '2');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse2', '2', '2');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse2', '2', '2');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse3', '4', '1');

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse3', '4', '1');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('1', 'LC-TV', '5', '50', '40');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('1', 'LC-TV', '5', '50', '40');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('2', 'LC-KeyChain', '5', '5', '5');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('2', 'LC-KeyChain', '5', '5', '5');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('3', 'LC-Phone', '2', '10', '10');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('3', 'LC-Phone', '2', '10', '10');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('4', 'LC-T-Shirt', '4', '10', '20');

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES ('4', 'LC-T-Shirt', '4', '10', '20');
```

```testcase:003-sample:sample:mysql
insert into Warehouse (name, product_id, units) values ('LCHouse1', '1', '1');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('LCHouse1', '1', '1');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('WH1', 1, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('WH1', 1, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('WH1', 1, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('WH1', 2, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('WH1', 1, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('WH1', 2, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('WH1', 1, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('WH2', 1, 5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('WH1', 1, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('WH2', 1, 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('WH1', 1, 0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('WH1', 1, 0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('North', 1, 100);

INSERT INTO Warehouse (name, product_id, units) VALUES ('South', 2, 50);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('North', 1, 100);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('South', 2, 50);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 2, 50);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 2, 50);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 2, 50);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 1, 60);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 2, 50);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 1, 60);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 2, 50);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 2, 50);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 2, 50);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 1, 60);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 2, 50);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 1, 60);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 2, 50);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 2, 50);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 2, 30);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 1, 40);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 2, 50);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Alpha', 1, 60);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 2, 30);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 1, 40);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 2, 50);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Alpha', 1, 60);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Beta', 2, 10);

INSERT INTO Warehouse (name, product_id, units) VALUES ('Gamma', 1, 20);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (1, 'BoxA', 2, 3, 4);

INSERT INTO [Products] ([product_id], [product_name], [Width], [Length], [Height]) VALUES (2, 'BoxB', 5, 5, 5);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Beta', 2, 10);

INSERT INTO [Warehouse] ([name], [product_id], [units]) VALUES ('Gamma', 1, 20);
```

