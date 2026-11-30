---
title: "Khách hàng tiềm năng và đối tác hàng ngày"
slug: "khach-hang-tiem-nang-va-doi-tac-hang-ngay"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `DailySales`

| Column Name | Type |
| :--- | :--- |
| date_id | date |
| make_name | varchar |
| lead_id | int |
| partner_id | int |

Bảng này không có khóa chính, có thể chứa các dòng trùng lặp.  
Bảng này chứa thông tin ngày bán và tên hãng sản phẩm (`make_name`), cùng mã định danh của khách hàng tiềm năng (`lead_id`) và đối tác (`partner_id`) mà sản phẩm đã được bán cho họ.  
Tên hãng chỉ gồm các chữ cái tiếng Anh in thường.

Viết giải pháp SQL để với mỗi cặp `date_id` và `make_name`, hãy tìm số lượng khách hàng tiềm năng phân biệt (`unique_leads`) và số lượng đối tác phân biệt (`unique_partners`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `DailySales`:

| date_id | make_name | lead_id | partner_id |
| :--- | :--- | :--- | :--- |
| 2020-12-08 | toyota | 0 | 1 |
| 2020-12-08 | toyota | 1 | 0 |
| 2020-12-08 | toyota | 1 | 2 |
| 2020-12-07 | toyota | 0 | 2 |
| 2020-12-07 | toyota | 0 | 1 |
| 2020-12-08 | honda | 1 | 2 |
| 2020-12-08 | honda | 2 | 1 |
| 2020-12-07 | honda | 0 | 1 |
| 2020-12-07 | honda | 1 | 2 |
| 2020-12-07 | honda | 2 | 1 |

#### Kết quả đầu ra (Output):

| date_id | make_name | unique_leads | unique_partners |
| :--- | :--- | :--- | :--- |
| 2020-12-08 | toyota | 2 | 3 |
| 2020-12-07 | toyota | 1 | 2 |
| 2020-12-08 | honda | 2 | 2 |
| 2020-12-07 | honda | 3 | 2 |

#### Giải thích:

- Với `toyota` vào ngày `2020-12-08`: có các `lead_id` là (0, 1) -> 2 khách hàng tiềm năng phân biệt; các `partner_id` là (0, 1, 2) -> 3 đối tác phân biệt.
- Với `toyota` vào ngày `2020-12-07`: có `lead_id` là (0) -> 1 khách hàng tiềm năng phân biệt; các `partner_id` là (1, 2) -> 2 đối tác phân biệt.
- Với `honda` vào ngày `2020-12-08`: có các `lead_id` là (1, 2) -> 2 khách hàng tiềm năng phân biệt; các `partner_id` là (1, 2) -> 2 đối tác phân biệt.
- Với `honda` vào ngày `2020-12-07`: có các `lead_id` là (0, 1, 2) -> 3 khách hàng tiềm năng phân biệt; các `partner_id` là (1, 2) -> 2 đối tác phân biệt.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    date_id,
    make_name,
    COUNT(DISTINCT lead_id) AS unique_leads,
    COUNT(DISTINCT partner_id) AS unique_partners
FROM DailySales
GROUP BY date_id, make_name;
```

```sql:solution:mssql
SELECT
    [date_id],
    [make_name],
    COUNT(DISTINCT [lead_id]) AS unique_leads,
    COUNT(DISTINCT [partner_id]) AS unique_partners
FROM [DailySales]
GROUP BY [date_id], [make_name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS DailySales (
    date_id DATE,
    make_name VARCHAR(20),
    lead_id INT,
    partner_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'DailySales')
CREATE TABLE [DailySales] (
    [date_id] DATE,
    [make_name] VARCHAR(20),
    [lead_id] INT,
    [partner_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '1', '0');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'toyota', '0', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'toyota', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'honda', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'honda', '2', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '2', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '1', '0');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'toyota', '0', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'toyota', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'honda', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'honda', '2', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '2', '1');
```

```testcase:002-sample:sample:mysql
insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '1', '0');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '1', '0');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'toyota', '0', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'toyota', '0', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'toyota', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'toyota', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'honda', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'honda', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'honda', '2', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'honda', '2', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '0', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '1', '2');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '2', '1');

insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-7', 'honda', '2', '1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '1', '0');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '1', '0');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'toyota', '0', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'toyota', '0', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'toyota', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'toyota', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'honda', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'honda', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'honda', '2', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'honda', '2', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '0', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '1', '2');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '2', '1');

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-7', 'honda', '2', '1');
```

```testcase:003-sample:sample:mysql
insert into DailySales (date_id, make_name, lead_id, partner_id) values ('2020-12-8', 'toyota', '0', '1');
```

```testcase:003-sample:sample:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-8', 'toyota', '0', '1');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-01-01', 'ford', 1, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-01-01', 'ford', 1, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-01-01', 'ford', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-01-01', 'ford', 2, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-01-01', 'ford', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-01-01', 'ford', 2, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-01-01', 'ford', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-01-01', 'ford', 1, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-01-01', 'ford', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-01-01', 'ford', 1, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-05-10', 'audi', 5, 10);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-05-10', 'audi', 5, 10);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-05-10', 'audi', 5, 10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-05-10', 'audi', 5, 10);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-05-10', 'audi', 5, 10);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-05-10', 'audi', 5, 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-05-01', 'bmw', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-05-02', 'bmw', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-05-03', 'bmw', 1, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-05-01', 'bmw', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-05-02', 'bmw', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-05-03', 'bmw', 1, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-06-15', 'tesla', 10, 20);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-06-15', 'nissan', 10, 20);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-06-15', 'hyundai', 10, 20);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-06-15', 'tesla', 10, 20);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-06-15', 'nissan', 10, 20);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-06-15', 'hyundai', 10, 20);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-07-01', 'mazda', 1, 100);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-07-01', 'mazda', 1, 100);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-07-01', 'mazda', 2, 100);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-07-01', 'mazda', 2, 200);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-07-01', 'mazda', 1, 100);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-07-01', 'mazda', 1, 100);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-07-01', 'mazda', 2, 100);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-07-01', 'mazda', 2, 200);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 5, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'subaru', 4, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'toyota', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'subaru', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'subaru', 3, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'toyota', 2, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'subaru', 0, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'toyota', 0, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'subaru', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'toyota', 3, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'toyota', 5, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'subaru', 0, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 0, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 2, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 5, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'subaru', 4, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'toyota', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'subaru', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'subaru', 3, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'toyota', 2, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'subaru', 0, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'toyota', 0, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'subaru', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'toyota', 3, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'toyota', 5, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'subaru', 0, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 0, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 2, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'ford', 0, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'subaru', 2, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'kia', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'ford', 1, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'subaru', 2, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'kia', 1, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'subaru', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 0, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'subaru', 0, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'kia', 0, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'ford', 2, 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'ford', 0, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'subaru', 2, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'kia', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'ford', 1, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'subaru', 2, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'kia', 1, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'subaru', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 0, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'subaru', 0, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'kia', 0, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'ford', 2, 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 2, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'honda', 5, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'toyota', 3, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'honda', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 2, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 5, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 2, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'honda', 5, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'toyota', 3, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'honda', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 2, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 5, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'kia', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 0, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 5, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 3, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 1, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 3, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 0, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 0, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 1, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 4, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'kia', 3, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'chevrolet', 2, 0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'kia', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 0, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 5, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 3, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 1, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 3, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 0, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 0, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 1, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 4, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'kia', 3, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'chevrolet', 2, 0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 1, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'subaru', 4, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'ford', 1, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'subaru', 2, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'subaru', 1, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'ford', 3, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'honda', 0, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'ford', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'kia', 1, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'ford', 0, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'ford', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'ford', 3, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'subaru', 5, 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 1, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'subaru', 4, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'ford', 1, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'subaru', 2, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'subaru', 1, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'ford', 3, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'honda', 0, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'ford', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'kia', 1, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'ford', 0, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'ford', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'ford', 3, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'subaru', 5, 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'honda', 3, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'chevrolet', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'honda', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 3, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'honda', 1, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'chevrolet', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'ford', 1, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'honda', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'toyota', 5, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'honda', 2, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 2, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'honda', 3, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'chevrolet', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'honda', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 3, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'honda', 1, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'chevrolet', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'ford', 1, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'honda', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'toyota', 5, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'honda', 2, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 2, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'ford', 5, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'toyota', 2, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 3, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'chevrolet', 2, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'ford', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'ford', 0, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'chevrolet', 1, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 5, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'ford', 3, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'toyota', 1, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'chevrolet', 2, 3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'ford', 5, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'toyota', 2, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 3, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'chevrolet', 2, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'ford', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'ford', 0, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'chevrolet', 1, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 5, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'ford', 3, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'toyota', 1, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'chevrolet', 2, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'ford', 5, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'honda', 3, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'honda', 3, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'honda', 3, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 4, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'ford', 3, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 2, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'honda', 1, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 0, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 0, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'kia', 2, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'ford', 5, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'honda', 3, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'honda', 3, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'honda', 3, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 4, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'ford', 3, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 2, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'honda', 1, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 0, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 0, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'kia', 2, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 4, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 4, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 4, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 5, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 5, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 2, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'toyota', 2, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'toyota', 3, 0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 4, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 4, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 4, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 5, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 5, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 2, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'toyota', 2, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'toyota', 3, 0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 4, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 3, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'kia', 4, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'subaru', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 2, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 0, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'subaru', 0, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'subaru', 2, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'subaru', 4, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 4, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 0, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'subaru', 0, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 4, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 3, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'kia', 4, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'subaru', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 2, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 0, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'subaru', 0, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'subaru', 2, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'subaru', 4, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 4, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 0, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'subaru', 0, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 0, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 1, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 1, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 1, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'subaru', 0, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'subaru', 0, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'chevrolet', 2, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 0, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 0, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 1, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 1, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 1, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'subaru', 0, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'subaru', 0, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'chevrolet', 2, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 0, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 1, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 4, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 4, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 5, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'toyota', 1, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'toyota', 3, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 3, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'toyota', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'chevrolet', 5, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 1, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'toyota', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'kia', 2, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'chevrolet', 5, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 1, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 1, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 4, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 4, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 5, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'toyota', 1, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'toyota', 3, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 3, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'toyota', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'chevrolet', 5, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 1, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'toyota', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'kia', 2, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'chevrolet', 5, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 1, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 0, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-02', 'chevrolet', 1, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2021-01-01', 'kia', 2, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'ford', 3, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'honda', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'honda', 0, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'kia', 2, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'honda', 3, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-01', 'honda', 0, 0);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'ford', 3, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'honda', 1, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-25', 'chevrolet', 0, 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 0, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-02', 'chevrolet', 1, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2021-01-01', 'kia', 2, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'ford', 3, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'honda', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'honda', 0, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'kia', 2, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'honda', 3, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-01', 'honda', 0, 0);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'ford', 3, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'honda', 1, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-12-25', 'chevrolet', 0, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 5, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 2, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'toyota', 3, 2);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 5, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 5, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 4, 4);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'toyota', 3, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'ford', 3, 1);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'kia', 4, 3);

INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-11-03', 'chevrolet', 5, 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 5, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 2, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'toyota', 3, 2);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 5, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 5, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 4, 4);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'toyota', 3, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'ford', 3, 1);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'kia', 4, 3);

INSERT INTO [DailySales] ([date_id], [make_name], [lead_id], [partner_id]) VALUES ('2020-11-03', 'chevrolet', 5, 3);
```
