---
title: "Giá trị sản phẩm qua hóa đơn"
slug: "gia-tri-san-pham-qua-hoa-don"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| name | varchar |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa mã sản phẩm và tên sản phẩm. Không có hai sản phẩm nào trùng tên.

Bảng: `Invoice`

| Column Name | Type |
| :--- | :--- |
| invoice_id | int |
| product_id | int |
| rest | int |
| paid | int |
| canceled | int |
| refunded | int |

`invoice_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng đại diện cho một hóa đơn thanh toán cho sản phẩm có mã `product_id`, bao gồm số tiền còn nợ (`rest`), số tiền đã thanh toán (`paid`), số tiền đã hủy (`canceled`), và số tiền đã hoàn lại (`refunded`).

Viết giải pháp SQL để báo cáo cho từng sản phẩm:
- `name`: Tên sản phẩm.
- `rest`: Tổng số tiền còn lại của sản phẩm qua tất cả các hóa đơn.
- `paid`: Tổng số tiền đã thanh toán.
- `canceled`: Tổng số tiền đã hủy.
- `refunded`: Tổng số tiền đã hoàn trả.

Nếu một sản phẩm không có hóa đơn nào, hiển thị giá trị là `0`.

Trả về bảng kết quả được sắp xếp theo `name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Product`:

| product_id | name |
| :--- | :--- |
| 0 | Ham |
| 1 | Bacon |

Bảng `Invoice`:

| invoice_id | product_id | rest | paid | canceled | refunded |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 23 | 0 | 2 | 0 | 5 | 0 |
| 12 | 0 | 0 | 4 | 0 | 3 |
| 1 | 1 | 1 | 1 | 0 | 1 |
| 2 | 1 | 1 | 0 | 1 | 1 |
| 3 | 1 | 0 | 1 | 1 | 1 |
| 4 | 1 | 1 | 1 | 1 | 0 |

#### Kết quả đầu ra (Output):

| name | rest | paid | canceled | refunded |
| :--- | :--- | :--- | :--- | :--- |
| Bacon | 3 | 3 | 3 | 3 |
| Ham | 2 | 4 | 5 | 3 |

#### Giải thích:

- Đối với sản phẩm Bacon (ID 1):
  - rest: $1 + 1 + 0 + 1 = 3$
  - paid: $1 + 0 + 1 + 1 = 3$
  - canceled: $0 + 1 + 1 + 1 = 3$
  - refunded: $1 + 1 + 1 + 0 = 3$
- Đối với sản phẩm Ham (ID 0):
  - rest: $2 + 0 = 2$
  - paid: $0 + 4 = 4$
  - canceled: $5 + 0 = 5$
  - refunded: $0 + 3 = 3$

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p.name,
    IFNULL(SUM(i.rest), 0) AS rest,
    IFNULL(SUM(i.paid), 0) AS paid,
    IFNULL(SUM(i.canceled), 0) AS canceled,
    IFNULL(SUM(i.refunded), 0) AS refunded
FROM Product p
LEFT JOIN Invoice i ON p.product_id = i.product_id
GROUP BY p.product_id, p.name
ORDER BY p.name ASC;
```

```sql:solution:mssql
SELECT
    p.[name],
    ISNULL(SUM(i.[rest]), 0) AS rest,
    ISNULL(SUM(i.[paid]), 0) AS paid,
    ISNULL(SUM(i.[canceled]), 0) AS canceled,
    ISNULL(SUM(i.[refunded]), 0) AS refunded
FROM [Product] p
LEFT JOIN [Invoice] i ON p.[product_id] = i.[product_id]
GROUP BY p.[product_id], p.[name]
ORDER BY p.[name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Product (
    product_id INT,
    name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS Invoice (
    invoice_id INT,
    product_id INT,
    rest INT,
    paid INT,
    canceled INT,
    refunded INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Product')
CREATE TABLE [Product] (
    [product_id] INT,
    [name] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Invoice')
CREATE TABLE [Invoice] (
    [invoice_id] INT,
    [product_id] INT,
    [rest] INT,
    [paid] INT,
    [canceled] INT,
    [refunded] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Product (product_id, name) values ('0', 'ham');

insert into Product (product_id, name) values ('1', 'bacon');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('23', '0', '2', '0', '5', '0');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('12', '0', '0', '4', '0', '3');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('1', '1', '1', '1', '0', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('2', '1', '1', '0', '1', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('3', '1', '0', '1', '1', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('4', '1', '1', '1', '1', '0');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES ('0', 'ham');

INSERT INTO [Product] ([product_id], [name]) VALUES ('1', 'bacon');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('23', '0', '2', '0', '5', '0');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('12', '0', '0', '4', '0', '3');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('1', '1', '1', '1', '0', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('2', '1', '1', '0', '1', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('3', '1', '0', '1', '1', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('4', '1', '1', '1', '1', '0');
```

```testcase:002-sample:sample:mysql
insert into Product (product_id, name) values ('0', 'ham');

insert into Product (product_id, name) values ('0', 'ham');

insert into Product (product_id, name) values ('1', 'bacon');

insert into Product (product_id, name) values ('1', 'bacon');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('23', '0', '2', '0', '5', '0');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('23', '0', '2', '0', '5', '0');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('12', '0', '0', '4', '0', '3');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('12', '0', '0', '4', '0', '3');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('1', '1', '1', '1', '0', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('1', '1', '1', '1', '0', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('2', '1', '1', '0', '1', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('2', '1', '1', '0', '1', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('3', '1', '0', '1', '1', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('3', '1', '0', '1', '1', '1');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('4', '1', '1', '1', '1', '0');

insert into Invoice (invoice_id, product_id, rest, paid, canceled, refunded) values ('4', '1', '1', '1', '1', '0');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES ('0', 'ham');

INSERT INTO [Product] ([product_id], [name]) VALUES ('0', 'ham');

INSERT INTO [Product] ([product_id], [name]) VALUES ('1', 'bacon');

INSERT INTO [Product] ([product_id], [name]) VALUES ('1', 'bacon');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('23', '0', '2', '0', '5', '0');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('23', '0', '2', '0', '5', '0');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('12', '0', '0', '4', '0', '3');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('12', '0', '0', '4', '0', '3');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('1', '1', '1', '1', '0', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('1', '1', '1', '1', '0', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('2', '1', '1', '0', '1', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('2', '1', '1', '0', '1', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('3', '1', '0', '1', '1', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('3', '1', '0', '1', '1', '1');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('4', '1', '1', '1', '1', '0');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES ('4', '1', '1', '1', '1', '0');
```

```testcase:003-sample:sample:mysql
insert into Product (product_id, name) values ('0', 'ham');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES ('0', 'ham');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 1, 10, 20, 0, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 1, 10, 20, 0, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 1, 5, 10, 0, 0), (2, 1, 5, 10, 2, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 1, 5, 10, 0, 0), (2, 1, 5, 10, 2, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (5, 2, 10, 25, 5, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (5, 2, 10, 25, 5, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (5, 2, 10, 25, 5, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (6, 1, 12, 30, 6, 0);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (5, 2, 10, 25, 5, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (6, 1, 12, 30, 6, 0);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (5, 2, 10, 25, 5, 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (5, 2, 10, 25, 5, 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (5, 2, 10, 25, 5, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (6, 1, 12, 30, 6, 0);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (5, 2, 10, 25, 5, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (6, 1, 12, 30, 6, 0);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (5, 2, 10, 25, 5, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (5, 2, 10, 25, 5, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (5, 2, 10, 25, 5, 2);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (6, 1, 12, 30, 6, 0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (3, 2, 6, 15, 3, 0);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (4, 1, 8, 20, 4, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (5, 2, 10, 25, 5, 2);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (6, 1, 12, 30, 6, 0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_id, name) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO Invoice (invoice_id, product_id, rest, paid, canceled, refunded) VALUES (2, 1, 4, 10, 2, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [name]) VALUES (1, 'ProductA'), (2, 'ProductB');

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (1, 2, 2, 5, 1, 1);

INSERT INTO [Invoice] ([invoice_id], [product_id], [rest], [paid], [canceled], [refunded]) VALUES (2, 1, 4, 10, 2, 2);
```

