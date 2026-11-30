---
title: "Chênh lệch số lượng táo và cam"
slug: "chenh-lech-so-luong-tao-va-cam"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Sales`

| Column Name | Type |
| :--- | :--- |
| sale_date | date |
| fruit | enum |
| sold_num | int |

Tổ hợp `(sale_date, fruit)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Cột `fruit` có kiểu ENUM nhận một trong hai giá trị ('apples', 'oranges').  
Bảng này lưu số lượng quả táo (`apples`) và cam (`oranges`) được bán trong mỗi ngày.

Viết giải pháp SQL để báo cáo sự chênh lệch giữa số lượng quả **táo** và quả **cam** được bán mỗi ngày (`diff = số táo bán - số cam bán`).

Trả về bảng kết quả được sắp xếp theo `sale_date` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Sales`:

| sale_date | fruit | sold_num |
| :--- | :--- | :--- |
| 2020-05-01 | apples | 10 |
| 2020-05-01 | oranges | 8 |
| 2020-05-02 | apples | 15 |
| 2020-05-02 | oranges | 15 |
| 2020-05-03 | apples | 20 |
| 2020-05-03 | oranges | 0 |
| 2020-05-04 | apples | 15 |
| 2020-05-04 | oranges | 16 |

#### Kết quả đầu ra (Output):

| sale_date | diff |
| :--- | :--- |
| 2020-05-01 | 2 |
| 2020-05-02 | 0 |
| 2020-05-03 | 20 |
| 2020-05-04 | -1 |

#### Giải thích:

- Ngày 2020-05-01: 10 táo và 8 cam -> Chênh lệch: 10 - 8 = 2.
- Ngày 2020-05-02: 15 táo và 15 cam -> Chênh lệch: 15 - 15 = 0.
- Ngày 2020-05-03: 20 táo và 0 cam -> Chênh lệch: 20 - 0 = 20.
- Ngày 2020-05-04: 15 táo và 16 cam -> Chênh lệch: 15 - 16 = -1.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    sale_date,
    SUM(CASE WHEN fruit = 'apples' THEN sold_num ELSE -sold_num END) AS diff
FROM Sales
GROUP BY sale_date
ORDER BY sale_date ASC;
```

```sql:solution:mssql
SELECT
    [sale_date],
    SUM(CASE WHEN [fruit] = 'apples' THEN [sold_num] ELSE -[sold_num] END) AS diff
FROM [Sales]
GROUP BY [sale_date]
ORDER BY [sale_date] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Sales (
    sale_date DATE,
    fruit ENUM('apples', 'oranges'),
    sold_num INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sales')
CREATE TABLE [Sales] (
    [sale_date] DATE,
    [fruit] VARCHAR(10),
    [sold_num] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'apples', '10');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'oranges', '8');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-02', 'apples', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-02', 'oranges', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-03', 'apples', '20');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-03', 'oranges', '0');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-04', 'apples', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-04', 'oranges', '16');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-01', 'apples', 10);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-01', 'oranges', 8);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-02', 'apples', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-02', 'oranges', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-03', 'apples', 20);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-03', 'oranges', 0);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-04', 'apples', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-04', 'oranges', 16);
```

```testcase:002-sample:sample:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'apples', '10');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'apples', '10');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'oranges', '8');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'oranges', '8');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-02', 'apples', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-02', 'apples', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-02', 'oranges', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-02', 'oranges', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-03', 'apples', '20');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-03', 'apples', '20');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-03', 'oranges', '0');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-03', 'oranges', '0');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-04', 'apples', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-04', 'apples', '15');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-04', 'oranges', '16');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-04', 'oranges', '16');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-01', 'apples', 10);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-01', 'apples', 10);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-01', 'oranges', 8);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-01', 'oranges', 8);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-02', 'apples', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-02', 'apples', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-02', 'oranges', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-02', 'oranges', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-03', 'apples', 20);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-03', 'apples', 20);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-03', 'oranges', 0);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-03', 'oranges', 0);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-04', 'apples', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-04', 'apples', 15);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-04', 'oranges', 16);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-04', 'oranges', 16);
```

```testcase:003-sample:sample:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'apples', '10');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-05-01', 'apples', 10);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-01-01', 'apples', '50');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-01-01', 'oranges', '50');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-01-01', 'apples', 50);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-01-01', 'oranges', 50);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-01-01', 'apples', '10');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-01-01', 'oranges', '100');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-01-01', 'apples', 10);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-01-01', 'oranges', 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-01-01', 'apples', '0');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-01-01', 'oranges', '0');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-01-01', 'apples', 0);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-01-01', 'oranges', 0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-06-01', 'apples', '100');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-06-01', 'oranges', '50');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-06-02', 'apples', '80');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-06-02', 'oranges', '90');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-06-01', 'apples', 100);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-06-01', 'oranges', 50);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-06-02', 'apples', 80);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-06-02', 'oranges', 90);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-07-01', 'apples', '40');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-07-02', 'oranges', '30');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-07-01', 'apples', 40);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-07-02', 'oranges', 30);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'apples', '182');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'oranges', '70');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'apples', '163');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'oranges', '138');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-16', 'apples', '176');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-16', 'oranges', '19');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-20', 'apples', '139');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-20', 'oranges', '106');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'apples', '128');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'oranges', '80');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-27', 'apples', '190');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-27', 'oranges', '10');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'apples', 182);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'oranges', 70);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'apples', 163);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'oranges', 138);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-16', 'apples', 176);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-16', 'oranges', 19);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-20', 'apples', 139);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-20', 'oranges', 106);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'apples', 128);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'oranges', 80);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-27', 'apples', 190);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-27', 'oranges', 10);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-03', 'apples', '38');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-03', 'oranges', '113');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'apples', '161');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'oranges', '3');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-27', 'apples', '135');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-27', 'oranges', '108');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-03', 'apples', 38);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-03', 'oranges', 113);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'apples', 161);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'oranges', 3);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-27', 'apples', 135);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-27', 'oranges', 108);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'apples', '129');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'oranges', '27');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'apples', '104');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'oranges', '142');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-10', 'apples', '198');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-10', 'oranges', '117');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-12', 'apples', '70');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-12', 'oranges', '174');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'apples', '32');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'oranges', '49');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-24', 'apples', '66');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-24', 'oranges', '105');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'apples', '120');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'oranges', '58');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'apples', 129);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'oranges', 27);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'apples', 104);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'oranges', 142);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-10', 'apples', 198);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-10', 'oranges', 117);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-12', 'apples', 70);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-12', 'oranges', 174);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'apples', 32);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'oranges', 49);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-24', 'apples', 66);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-24', 'oranges', 105);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'apples', 120);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'oranges', 58);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-03', 'apples', '126');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-03', 'oranges', '84');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'apples', '84');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'oranges', '63');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'apples', '42');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'oranges', '78');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-28', 'apples', '35');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-28', 'oranges', '51');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-03', 'apples', 126);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-03', 'oranges', 84);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'apples', 84);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'oranges', 63);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'apples', 42);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'oranges', 78);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-28', 'apples', 35);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-28', 'oranges', 51);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-01', 'apples', '190');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-01', 'oranges', '36');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'apples', '3');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'oranges', '118');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'apples', '102');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'oranges', '51');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-20', 'apples', '54');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-20', 'oranges', '124');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-29', 'apples', '129');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-29', 'oranges', '115');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-01', 'apples', 190);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-01', 'oranges', 36);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'apples', 3);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'oranges', 118);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'apples', 102);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'oranges', 51);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-20', 'apples', 54);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-20', 'oranges', 124);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-29', 'apples', 129);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-29', 'oranges', 115);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'apples', '79');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'oranges', '100');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-12', 'apples', '109');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-12', 'oranges', '133');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'apples', '8');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'oranges', '82');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-21', 'apples', '109');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-21', 'oranges', '23');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-24', 'apples', '20');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-24', 'oranges', '22');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'apples', 79);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'oranges', 100);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-12', 'apples', 109);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-12', 'oranges', 133);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'apples', 8);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'oranges', 82);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-21', 'apples', 109);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-21', 'oranges', 23);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-24', 'apples', 20);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-24', 'oranges', 22);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'apples', '4');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'oranges', '33');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-04', 'apples', '33');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-04', 'oranges', '180');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'apples', '38');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'oranges', '166');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'apples', '29');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'oranges', '155');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-18', 'apples', '174');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-18', 'oranges', '142');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-28', 'apples', '178');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-28', 'oranges', '75');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'apples', 4);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'oranges', 33);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-04', 'apples', 33);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-04', 'oranges', 180);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'apples', 38);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'oranges', 166);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'apples', 29);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'oranges', 155);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-18', 'apples', 174);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-18', 'oranges', 142);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-28', 'apples', 178);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-28', 'oranges', 75);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-03', 'apples', '60');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-03', 'oranges', '129');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'apples', '149');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'oranges', '18');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-28', 'apples', '3');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-28', 'oranges', '11');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-03', 'apples', 60);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-03', 'oranges', 129);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'apples', 149);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'oranges', 18);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-28', 'apples', 3);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-28', 'oranges', 11);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-01', 'apples', '30');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-01', 'oranges', '21');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'apples', '85');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'oranges', '0');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-05', 'apples', '170');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-05', 'oranges', '26');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-07', 'apples', '1');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-07', 'oranges', '125');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-11', 'apples', '18');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-11', 'oranges', '86');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-18', 'apples', '48');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-18', 'oranges', '117');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'apples', '116');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'oranges', '101');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-24', 'apples', '137');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-24', 'oranges', '184');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-01', 'apples', 30);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-01', 'oranges', 21);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'apples', 85);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'oranges', 0);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-05', 'apples', 170);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-05', 'oranges', 26);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-07', 'apples', 1);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-07', 'oranges', 125);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-11', 'apples', 18);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-11', 'oranges', 86);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-18', 'apples', 48);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-18', 'oranges', 117);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'apples', 116);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'oranges', 101);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-24', 'apples', 137);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-24', 'oranges', 184);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'apples', '43');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'oranges', '133');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'apples', '59');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'oranges', '160');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'apples', '156');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'oranges', '124');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-21', 'apples', '160');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-21', 'oranges', '141');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-27', 'apples', '189');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-27', 'oranges', '127');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'apples', 43);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'oranges', 133);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'apples', 59);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'oranges', 160);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'apples', 156);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'oranges', 124);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-21', 'apples', 160);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-21', 'oranges', 141);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-27', 'apples', 189);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-27', 'oranges', 127);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-07', 'apples', '46');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-07', 'oranges', '200');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'apples', '28');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'oranges', '10');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-13', 'apples', '45');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-13', 'oranges', '34');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'apples', '4');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'oranges', '103');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'apples', '34');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-17', 'oranges', '139');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-07', 'apples', 46);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-07', 'oranges', 200);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'apples', 28);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'oranges', 10);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-13', 'apples', 45);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-13', 'oranges', 34);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'apples', 4);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'oranges', 103);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'apples', 34);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-17', 'oranges', 139);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'apples', '100');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-02', 'oranges', '122');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'apples', '49');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'oranges', '154');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'apples', '199');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'oranges', '55');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'apples', '156');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'oranges', '97');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-10', 'apples', '34');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-10', 'oranges', '14');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'apples', '16');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'oranges', '44');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-23', 'apples', '16');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-23', 'oranges', '35');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'apples', '105');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'oranges', '22');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'apples', 100);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-02', 'oranges', 122);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'apples', 49);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'oranges', 154);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'apples', 199);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'oranges', 55);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'apples', 156);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'oranges', 97);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-10', 'apples', 34);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-10', 'oranges', 14);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'apples', 16);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'oranges', 44);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-23', 'apples', 16);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-23', 'oranges', 35);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'apples', 105);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'oranges', 22);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-04', 'apples', '87');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-04', 'oranges', '195');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'apples', '56');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'oranges', '100');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-25', 'apples', '128');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-25', 'oranges', '149');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-04', 'apples', 87);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-04', 'oranges', 195);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'apples', 56);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'oranges', 100);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-25', 'apples', 128);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-25', 'oranges', 149);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'apples', '51');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-08', 'oranges', '160');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'apples', '128');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'oranges', '174');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'apples', '160');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-22', 'oranges', '197');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-25', 'apples', '143');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-25', 'oranges', '36');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'apples', 51);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-08', 'oranges', 160);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'apples', 128);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'oranges', 174);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'apples', 160);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-22', 'oranges', 197);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-25', 'apples', 143);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-25', 'oranges', 36);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'apples', '41');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-06', 'oranges', '33');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-12', 'apples', '82');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-12', 'oranges', '47');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'apples', '194');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-14', 'oranges', '144');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-20', 'apples', '70');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-20', 'oranges', '161');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-23', 'apples', '62');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-23', 'oranges', '148');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'apples', '104');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-26', 'oranges', '157');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'apples', 41);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-06', 'oranges', 33);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-12', 'apples', 82);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-12', 'oranges', 47);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'apples', 194);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-14', 'oranges', 144);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-20', 'apples', 70);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-20', 'oranges', 161);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-23', 'apples', 62);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-23', 'oranges', 148);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'apples', 104);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-26', 'oranges', 157);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-01', 'apples', '142');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-01', 'oranges', '133');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'apples', '94');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-09', 'oranges', '179');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-11', 'apples', '156');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-11', 'oranges', '67');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'apples', '66');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-15', 'oranges', '83');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-18', 'apples', '96');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-18', 'oranges', '14');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-23', 'apples', '194');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-23', 'oranges', '115');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-25', 'apples', '40');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-25', 'oranges', '138');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-29', 'apples', '63');

INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-08-29', 'oranges', '99');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-01', 'apples', 142);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-01', 'oranges', 133);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'apples', 94);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-09', 'oranges', 179);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-11', 'apples', 156);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-11', 'oranges', 67);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'apples', 66);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-15', 'oranges', 83);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-18', 'apples', 96);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-18', 'oranges', 14);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-23', 'apples', 194);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-23', 'oranges', 115);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-25', 'apples', 40);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-25', 'oranges', 138);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-29', 'apples', 63);

INSERT INTO [Sales] ([sale_date], [fruit], [sold_num]) VALUES ('2020-08-29', 'oranges', 99);
```
