---
title: "Giá sản phẩm ở từng cửa hàng"
slug: "gia-san-pham-o-tung-cua-hang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "CONDITIONAL LOGIC", "PIVOT"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| store | enum |
| price | int |

`(product_id, store)` là khóa chính của bảng này.  
`store` có kiểu ENUM ('store1', 'store2', 'store3') biểu thị cửa hàng mà sản phẩm đang được bán.  
`price` là giá bán của sản phẩm tại cửa hàng đó.

Viết giải pháp SQL để tìm giá của mỗi sản phẩm ở từng cửa hàng (`store1`, `store2`, `store3`). Nếu một sản phẩm không được bán ở cửa hàng nào, giá trị hiển thị sẽ là `null`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | store | price |
| :--- | :--- | :--- |
| 0 | store1 | 95 |
| 0 | store3 | 105 |
| 0 | store2 | 100 |
| 1 | store1 | 70 |
| 1 | store3 | 80 |

#### Kết quả đầu ra (Output):

| product_id | store1 | store2 | store3 |
| :--- | :--- | :--- | :--- |
| 0 | 95 | 100 | 105 |
| 1 | 70 | null | 80 |

#### Giải thích:

- Sản phẩm 0 có giá lần lượt là 95 ở store1, 100 ở store2 và 105 ở store3.
- Sản phẩm 1 có giá là 70 ở store1, 80 ở store3 và không được bán ở store2 (hiển thị null).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    product_id,
    SUM(IF(store = 'store1', price, NULL)) AS store1,
    SUM(IF(store = 'store2', price, NULL)) AS store2,
    SUM(IF(store = 'store3', price, NULL)) AS store3
FROM Products
GROUP BY product_id;
```

```sql:solution:mssql
SELECT
    [product_id],
    SUM(CASE WHEN [store] = 'store1' THEN [price] ELSE NULL END) AS store1,
    SUM(CASE WHEN [store] = 'store2' THEN [price] ELSE NULL END) AS store2,
    SUM(CASE WHEN [store] = 'store3' THEN [price] ELSE NULL END) AS store3
FROM [Products]
GROUP BY [product_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    store ENUM('store1', 'store2', 'store3'),
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [store] VARCHAR(10),
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Products (product_id, store, price) values ('0', 'store1', '95');

insert into Products (product_id, store, price) values ('0', 'store3', '105');

insert into Products (product_id, store, price) values ('0', 'store2', '100');

insert into Products (product_id, store, price) values ('1', 'store1', '70');

insert into Products (product_id, store, price) values ('1', 'store3', '80');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store1', '95');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store3', '105');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store2', '100');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'store1', '70');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'store3', '80');
```

```testcase:002-sample:sample:mysql
insert into Products (product_id, store, price) values ('0', 'store1', '95');

insert into Products (product_id, store, price) values ('0', 'store1', '95');

insert into Products (product_id, store, price) values ('0', 'store3', '105');

insert into Products (product_id, store, price) values ('0', 'store3', '105');

insert into Products (product_id, store, price) values ('0', 'store2', '100');

insert into Products (product_id, store, price) values ('0', 'store2', '100');

insert into Products (product_id, store, price) values ('1', 'store1', '70');

insert into Products (product_id, store, price) values ('1', 'store1', '70');

insert into Products (product_id, store, price) values ('1', 'store3', '80');

insert into Products (product_id, store, price) values ('1', 'store3', '80');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store1', '95');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store1', '95');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store3', '105');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store3', '105');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store2', '100');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store2', '100');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'store1', '70');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'store1', '70');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'store3', '80');

INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'store3', '80');
```

```testcase:003-sample:sample:mysql
insert into Products (product_id, store, price) values ('0', 'store1', '95');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('0', 'store1', '95');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 50);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 50);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 80);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 80);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 10);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 20);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 30);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 10);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 20);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 30);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 100);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 200);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 100);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 200);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 0);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 0);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (999, 'store1', 100000);

INSERT INTO Products (product_id, store, price) VALUES (999, 'store3', 250000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (999, 'store1', 100000);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (999, 'store3', 250000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (10, 'store1', 50);

INSERT INTO Products (product_id, store, price) VALUES (20, 'store2', 60);

INSERT INTO Products (product_id, store, price) VALUES (20, 'store3', 70);

INSERT INTO Products (product_id, store, price) VALUES (30, 'store1', 80);

INSERT INTO Products (product_id, store, price) VALUES (30, 'store2', 90);

INSERT INTO Products (product_id, store, price) VALUES (30, 'store3', 100);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (10, 'store1', 50);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (20, 'store2', 60);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (20, 'store3', 70);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (30, 'store1', 80);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (30, 'store2', 90);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (30, 'store3', 100);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 154);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 480);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 199);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 303);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 47);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 244);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 382);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 306);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 197);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 165);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 454);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store2', 100);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store1', 224);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store3', 41);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store2', 183);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 154);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 480);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 199);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 303);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 47);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 244);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 382);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 306);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 197);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 165);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 454);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store2', 100);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store1', 224);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store3', 41);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store2', 183);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 415);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 387);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 122);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 81);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 406);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 396);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store2', 414);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 262);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 397);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store2', 308);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store1', 295);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store3', 34);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store2', 165);

INSERT INTO Products (product_id, store, price) VALUES (7, 'store3', 372);

INSERT INTO Products (product_id, store, price) VALUES (7, 'store2', 113);

INSERT INTO Products (product_id, store, price) VALUES (7, 'store1', 119);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 415);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 387);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 122);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 81);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 406);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 396);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store2', 414);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 262);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 397);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store2', 308);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store1', 295);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store3', 34);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store2', 165);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (7, 'store3', 372);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (7, 'store2', 113);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (7, 'store1', 119);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 26);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 375);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 234);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 375);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 66);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 486);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store1', 290);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 321);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store2', 327);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 70);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store2', 236);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store3', 144);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store1', 33);

INSERT INTO Products (product_id, store, price) VALUES (7, 'store1', 54);

INSERT INTO Products (product_id, store, price) VALUES (7, 'store3', 388);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 26);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 375);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 234);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 375);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 66);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 486);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store1', 290);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 321);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store2', 327);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 70);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store2', 236);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store3', 144);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store1', 33);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (7, 'store1', 54);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (7, 'store3', 388);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 300);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 22);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 79);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 209);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 310);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 326);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store1', 412);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 342);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 119);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 19);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 409);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store1', 500);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 300);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 22);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 79);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 209);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 310);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 326);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store1', 412);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 342);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 119);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 19);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 409);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store1', 500);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 374);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 432);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 199);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 94);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 374);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 432);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 199);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 94);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 335);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 84);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 137);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 491);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 81);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 189);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store1', 431);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 401);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 137);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 335);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 84);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 137);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 491);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 81);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 189);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store1', 431);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 401);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 137);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 468);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 434);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 370);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 39);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store1', 490);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 220);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 424);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store2', 176);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 238);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 184);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store2', 141);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store3', 204);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 468);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 434);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 370);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 39);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store1', 490);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 220);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 424);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store2', 176);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 238);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 184);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store2', 141);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store3', 204);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 48);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 79);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 495);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 147);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 76);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 118);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 66);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store2', 332);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 292);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 345);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 478);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 158);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store2', 188);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 48);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 79);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 495);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 147);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 76);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 118);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 66);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store2', 332);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 292);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 345);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 478);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 158);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store2', 188);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 426);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 404);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 169);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 10);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store1', 94);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 118);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 109);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 301);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store2', 431);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 254);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 140);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store1', 76);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store3', 263);

INSERT INTO Products (product_id, store, price) VALUES (6, 'store2', 412);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 426);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 404);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 169);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 10);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store1', 94);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 118);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 109);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 301);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store2', 431);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 254);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 140);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store1', 76);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store3', 263);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'store2', 412);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 41);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 413);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 240);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store1', 256);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 181);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 278);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 465);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 166);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 41);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 413);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 240);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store1', 256);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 181);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 278);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 465);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 166);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 483);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 102);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 83);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 44);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store1', 238);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 62);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 448);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store2', 12);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 436);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 226);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 483);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 102);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 83);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 44);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store1', 238);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 62);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 448);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store2', 12);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 436);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 226);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 121);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 133);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 25);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 210);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 49);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 385);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 461);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 97);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 121);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 133);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 25);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 210);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 49);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 385);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 461);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 97);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store3', 489);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store1', 274);

INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 203);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store3', 446);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 277);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store3', 203);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store3', 386);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 292);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 142);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store3', 489);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store1', 274);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 203);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store3', 446);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 277);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store3', 203);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store3', 386);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 292);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 142);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'store2', 197);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store2', 390);

INSERT INTO Products (product_id, store, price) VALUES (2, 'store1', 113);

INSERT INTO Products (product_id, store, price) VALUES (3, 'store2', 221);

INSERT INTO Products (product_id, store, price) VALUES (4, 'store1', 84);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store3', 24);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store1', 237);

INSERT INTO Products (product_id, store, price) VALUES (5, 'store2', 356);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'store2', 197);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store2', 390);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'store1', 113);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'store2', 221);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'store1', 84);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store3', 24);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store1', 237);

INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'store2', 356);
```
