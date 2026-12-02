---
title: "Tìm khách hàng có doanh thu dương trong năm nay"
slug: "tim-khach-hang-co-doanh-thu-duong-trong-nam-nay"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["FILTERING", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| year | int |
| revenue | int |

`(customer_id, year)` là khóa chính của bảng này.  
Bảng này chứa mã khách hàng và doanh thu của họ qua các năm khác nhau.  
Lưu ý rằng doanh thu này có thể nhận giá trị âm.

Viết giải pháp SQL để báo cáo mã định danh của các khách hàng có **doanh thu dương** (`revenue > 0`) trong năm `2021`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| customer_id | year | revenue |
| :--- | :--- | :--- |
| 1 | 2018 | 50 |
| 1 | 2021 | 30 |
| 1 | 2020 | 70 |
| 2 | 2021 | -50 |
| 3 | 2018 | 10 |
| 3 | 2021 | -20 |
| 4 | 2021 | 20 |

#### Kết quả đầu ra (Output):

| customer_id |
| :--- |
| 1 |
| 4 |

#### Giải thích:

- Khách hàng 1 có doanh thu là 30 trong năm 2021 (dương).
- Khách hàng 2 có doanh thu là -50 trong năm 2021 (âm).
- Khách hàng 3 có doanh thu là -20 trong năm 2021 (âm).
- Khách hàng 4 có doanh thu là 20 trong năm 2021 (dương).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT customer_id
FROM Customers
WHERE year = 2021 AND revenue > 0;
```

```sql:solution:mssql
SELECT [customer_id]
FROM [Customers]
WHERE [year] = 2021 AND [revenue] > 0;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customers (
    customer_id INT,
    year INT,
    revenue INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customers')
CREATE TABLE [Customers] (
    [customer_id] INT,
    [year] INT,
    [revenue] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Customers (customer_id, year, revenue) values ('1', '2018', '50');

insert into Customers (customer_id, year, revenue) values ('1', '2021', '30');

insert into Customers (customer_id, year, revenue) values ('1', '2020', '70');

insert into Customers (customer_id, year, revenue) values ('2', '2021', '-50');

insert into Customers (customer_id, year, revenue) values ('3', '2018', '10');

insert into Customers (customer_id, year, revenue) values ('3', '2016', '50');

insert into Customers (customer_id, year, revenue) values ('4', '2021', '20');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2018', '50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2021', '30');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2020', '70');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('2', '2021', '-50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('3', '2018', '10');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('3', '2016', '50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('4', '2021', '20');
```

```testcase:002-sample:sample:mysql
insert into Customers (customer_id, year, revenue) values ('1', '2018', '50');

insert into Customers (customer_id, year, revenue) values ('1', '2018', '50');

insert into Customers (customer_id, year, revenue) values ('1', '2021', '30');

insert into Customers (customer_id, year, revenue) values ('1', '2021', '30');

insert into Customers (customer_id, year, revenue) values ('1', '2020', '70');

insert into Customers (customer_id, year, revenue) values ('1', '2020', '70');

insert into Customers (customer_id, year, revenue) values ('2', '2021', '-50');

insert into Customers (customer_id, year, revenue) values ('2', '2021', '-50');

insert into Customers (customer_id, year, revenue) values ('3', '2018', '10');

insert into Customers (customer_id, year, revenue) values ('3', '2018', '10');

insert into Customers (customer_id, year, revenue) values ('3', '2016', '50');

insert into Customers (customer_id, year, revenue) values ('3', '2016', '50');

insert into Customers (customer_id, year, revenue) values ('4', '2021', '20');

insert into Customers (customer_id, year, revenue) values ('4', '2021', '20');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2018', '50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2018', '50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2021', '30');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2021', '30');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2020', '70');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2020', '70');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('2', '2021', '-50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('2', '2021', '-50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('3', '2018', '10');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('3', '2018', '10');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('3', '2016', '50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('3', '2016', '50');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('4', '2021', '20');

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('4', '2021', '20');
```

```testcase:003-sample:sample:mysql
insert into Customers (customer_id, year, revenue) values ('1', '2018', '50');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES ('1', '2018', '50');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2021, 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2021, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2021, 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2021, 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2021, -50);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2021, -50);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2020, 500);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2020, 500);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2022, 500);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2022, 500);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2021, 10);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2021, -10);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2020, 100);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2021, 10);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2021, -10);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2020, 100);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2019, 100);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2020, -50);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, 25);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2019, 100);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2020, -50);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, 25);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2022, -85);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2020, -192);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2019, -22);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, -82);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, 217);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2020, -154);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2020, -86);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2019, -191);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2019, 265);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2022, 8);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2022, 287);

INSERT INTO Customers (customer_id, year, revenue) VALUES (12, 2021, 165);

INSERT INTO Customers (customer_id, year, revenue) VALUES (13, 2019, 20);

INSERT INTO Customers (customer_id, year, revenue) VALUES (14, 2022, 263);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2022, -85);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2020, -192);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2019, -22);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, -82);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, 217);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2020, -154);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2020, -86);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2019, -191);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2019, 265);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2022, 8);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2022, 287);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (12, 2021, 165);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (13, 2019, 20);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (14, 2022, 263);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2019, 131);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2019, -31);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2021, -10);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 104);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2020, -61);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2019, 246);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2021, 249);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2019, 131);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2019, -31);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2021, -10);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, 104);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2020, -61);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2019, 246);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2021, 249);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2019, 245);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2019, 81);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2019, 62);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2019, 151);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2020, 140);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2021, -129);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2021, 73);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2020, 159);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2022, 251);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2020, -65);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2019, 245);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2019, 81);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2019, 62);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2019, 151);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2020, 140);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2021, -129);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2021, 73);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2020, 159);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2022, 251);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2020, -65);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2021, 298);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2022, 207);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2019, -199);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 161);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2022, 184);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2019, 165);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2020, -32);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2022, 209);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2021, 58);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2021, 298);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2022, 207);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2019, -199);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, 161);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2022, 184);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2019, 165);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2020, -32);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2022, 209);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2021, 58);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2022, 183);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2020, 144);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2020, 294);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 49);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, -87);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2022, 0);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2019, 201);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2022, -168);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2021, 108);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2021, 273);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2020, 57);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2022, 183);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2020, 144);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2020, 294);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, 49);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, -87);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2022, 0);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2019, 201);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2022, -168);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2021, 108);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2021, 273);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2020, 57);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2019, -63);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2022, 278);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2022, -164);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2020, -33);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, 122);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2021, -140);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2022, 48);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2019, 283);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2020, 264);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2021, 179);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2019, -45);

INSERT INTO Customers (customer_id, year, revenue) VALUES (12, 2019, 121);

INSERT INTO Customers (customer_id, year, revenue) VALUES (13, 2020, -79);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2019, -63);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2022, 278);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2022, -164);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2020, -33);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, 122);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2021, -140);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2022, 48);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2019, 283);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2020, 264);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2021, 179);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2019, -45);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (12, 2019, 121);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (13, 2020, -79);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2020, -77);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2021, 182);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2022, 249);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 283);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, 70);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2022, -132);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2020, 130);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2019, -175);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2021, 118);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2021, 191);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2019, -90);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2020, -77);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2021, 182);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2022, 249);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, 283);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, 70);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2022, -132);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2020, 130);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2019, -175);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2021, 118);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2021, 191);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2019, -90);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2019, 71);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2019, 190);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2019, -90);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2020, 110);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, 215);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2022, 221);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2020, 299);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2021, 133);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2022, 122);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2022, 279);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2022, -39);

INSERT INTO Customers (customer_id, year, revenue) VALUES (12, 2021, 99);

INSERT INTO Customers (customer_id, year, revenue) VALUES (13, 2019, -44);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2019, 71);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2019, 190);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2019, -90);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2020, 110);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, 215);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2022, 221);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2020, 299);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2021, 133);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2022, 122);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2022, 279);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2022, -39);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (12, 2021, 99);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (13, 2019, -44);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2021, 171);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2020, -5);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2019, -47);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2020, 89);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, -173);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2020, 150);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2019, 181);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2022, 49);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2019, 35);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2021, 171);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2020, -5);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2019, -47);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2020, 89);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, -173);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2020, 150);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2019, 181);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2022, 49);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2019, 35);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2019, -56);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2022, -66);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2019, 181);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 240);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2022, -1);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2022, 99);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2021, -119);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2022, 67);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2019, -56);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2022, -66);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2019, 181);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, 240);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2022, -1);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2022, 99);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2021, -119);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2022, 67);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2022, 194);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2019, 48);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2022, 242);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 140);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2022, 182);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2020, -157);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2020, 86);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2021, 182);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2020, 86);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2019, 264);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2022, -127);

INSERT INTO Customers (customer_id, year, revenue) VALUES (12, 2020, 142);

INSERT INTO Customers (customer_id, year, revenue) VALUES (13, 2019, -100);

INSERT INTO Customers (customer_id, year, revenue) VALUES (14, 2022, 270);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2022, 194);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2019, 48);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2022, 242);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, 140);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2022, 182);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2020, -157);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2020, 86);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2021, 182);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2020, 86);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2019, 264);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2022, -127);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (12, 2020, 142);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (13, 2019, -100);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (14, 2022, 270);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2020, 195);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2019, 83);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2019, 209);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2022, -16);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2022, -156);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2020, 248);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2019, -24);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2022, 89);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2020, 56);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2022, 69);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2019, 64);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2020, 195);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2019, 83);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2019, 209);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2022, -16);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2022, -156);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2020, 248);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2019, -24);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2022, 89);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2020, 56);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2022, 69);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2019, 64);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2019, 260);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2021, -54);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2021, -132);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, -193);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, 64);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2021, -105);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2022, 245);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2021, 107);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2020, 18);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2022, -146);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2022, -118);

INSERT INTO Customers (customer_id, year, revenue) VALUES (12, 2019, 240);

INSERT INTO Customers (customer_id, year, revenue) VALUES (13, 2022, -72);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2019, 260);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2021, -54);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2021, -132);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, -193);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, 64);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2021, -105);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2022, 245);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2021, 107);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2020, 18);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2022, -146);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2022, -118);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (12, 2019, 240);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (13, 2022, -72);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2022, -82);

INSERT INTO Customers (customer_id, year, revenue) VALUES (2, 2021, -178);

INSERT INTO Customers (customer_id, year, revenue) VALUES (3, 2020, -112);

INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 207);

INSERT INTO Customers (customer_id, year, revenue) VALUES (5, 2021, -51);

INSERT INTO Customers (customer_id, year, revenue) VALUES (6, 2020, -142);

INSERT INTO Customers (customer_id, year, revenue) VALUES (7, 2022, -54);

INSERT INTO Customers (customer_id, year, revenue) VALUES (8, 2021, -82);

INSERT INTO Customers (customer_id, year, revenue) VALUES (9, 2019, 16);

INSERT INTO Customers (customer_id, year, revenue) VALUES (10, 2021, 225);

INSERT INTO Customers (customer_id, year, revenue) VALUES (11, 2022, -151);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (1, 2022, -82);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (2, 2021, -178);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (3, 2020, -112);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (4, 2021, 207);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (5, 2021, -51);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (6, 2020, -142);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (7, 2022, -54);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (8, 2021, -82);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (9, 2019, 16);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (10, 2021, 225);

INSERT INTO [Customers] ([customer_id], [year], [revenue]) VALUES (11, 2022, -151);
```
