---
title: "Sản phẩm tái chế và ít chất béo"
slug: "san-pham-tai-che-va-it-chat-beo"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["FILTERING", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| low_fats | enum |
| recyclable | enum |

`product_id` là khóa chính của bảng này.  
`low_fats` có kiểu ENUM ('Y', 'N'), trong đó 'Y' nghĩa là sản phẩm này ít chất béo và 'N' nghĩa là không.  
`recyclable` có kiểu ENUM ('Y', 'N'), trong đó 'Y' nghĩa là sản phẩm này có thể tái chế và 'N' nghĩa là không.

Viết giải pháp SQL để tìm mã định danh `product_id` của các sản phẩm vừa ít chất béo (`low_fats = 'Y'`), vừa có thể tái chế (`recyclable = 'Y'`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | low_fats | recyclable |
| :--- | :--- | :--- |
| 0 | Y | N |
| 1 | Y | Y |
| 2 | N | Y |
| 3 | Y | Y |
| 4 | N | N |

#### Kết quả đầu ra (Output):

| product_id |
| :--- |
| 1 |
| 3 |

#### Giải thích:

- Chỉ có sản phẩm 1 và sản phẩm 3 thỏa mãn cả hai điều kiện ít chất béo và có thể tái chế.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT product_id
FROM Products
WHERE low_fats = 'Y' AND recyclable = 'Y';
```

```sql:solution:mssql
SELECT [product_id]
FROM [Products]
WHERE [low_fats] = 'Y' AND [recyclable] = 'Y';
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    low_fats ENUM('Y', 'N'),
    recyclable ENUM('Y', 'N')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [low_fats] VARCHAR(1),
    [recyclable] VARCHAR(1)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Products (product_id, low_fats, recyclable) values ('0', 'Y', 'N');

insert into Products (product_id, low_fats, recyclable) values ('1', 'Y', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('2', 'N', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('3', 'Y', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('4', 'N', 'N');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('0', 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('1', 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('2', 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('3', 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('4', 'N', 'N');
```

```testcase:002-sample:sample:mysql
insert into Products (product_id, low_fats, recyclable) values ('0', 'Y', 'N');

insert into Products (product_id, low_fats, recyclable) values ('0', 'Y', 'N');

insert into Products (product_id, low_fats, recyclable) values ('1', 'Y', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('1', 'Y', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('2', 'N', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('2', 'N', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('3', 'Y', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('3', 'Y', 'Y');

insert into Products (product_id, low_fats, recyclable) values ('4', 'N', 'N');

insert into Products (product_id, low_fats, recyclable) values ('4', 'N', 'N');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('0', 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('0', 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('1', 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('1', 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('2', 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('2', 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('3', 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('3', 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('4', 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('4', 'N', 'N');
```

```testcase:003-sample:sample:mysql
insert into Products (product_id, low_fats, recyclable) values ('0', 'Y', 'N');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES ('0', 'Y', 'N');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'Y');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'Y');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'N');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'N');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'Y');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'Y');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'N');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'N');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (20, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (30, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (40, 'N', 'N');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (20, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (30, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (40, 'N', 'N');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'N', 'Y');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'N', 'Y');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'Y');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'Y');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'Y');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'Y');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'N', 'Y');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'N', 'Y');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (11, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (12, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (13, 'Y', 'Y');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (11, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (12, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (13, 'Y', 'Y');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (11, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (12, 'N', 'N');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (11, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (12, 'N', 'N');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'N');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'N');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (11, 'Y', 'Y');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (11, 'Y', 'Y');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'N', 'Y');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'N', 'Y');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'N', 'Y');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'N', 'Y');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'N', 'N');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'N', 'N');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (11, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (12, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (13, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (14, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (15, 'Y', 'N');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (11, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (12, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (13, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (14, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (15, 'Y', 'N');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'Y', 'Y');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'Y', 'Y');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'Y', 'Y');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'Y', 'Y');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'N', 'N');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'N', 'N');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, low_fats, recyclable) VALUES (1, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (2, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (3, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (4, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (5, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (6, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (7, 'Y', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (8, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (9, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (10, 'N', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (11, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (12, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (13, 'N', 'N');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (14, 'Y', 'Y');

INSERT INTO Products (product_id, low_fats, recyclable) VALUES (15, 'N', 'N');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (1, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (2, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (3, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (4, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (5, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (6, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (7, 'Y', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (8, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (9, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (10, 'N', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (11, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (12, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (13, 'N', 'N');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (14, 'Y', 'Y');

INSERT INTO [Products] ([product_id], [low_fats], [recyclable]) VALUES (15, 'N', 'N');
```
