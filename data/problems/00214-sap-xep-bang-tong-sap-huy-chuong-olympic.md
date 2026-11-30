---
title: "Sắp xếp bảng tổng sắp huy chương Olympic"
slug: "sap-xep-bang-tong-sap-huy-chuong-olympic"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["ORDER BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Olympic`

| Column Name | Type |
| :--- | :--- |
| country | varchar |
| gold_medals | int |
| silver_medals | int |
| bronze_medals | int |

`country` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về tên quốc gia `country`, số huy chương vàng `gold_medals`, huy chương bạc `silver_medals` và huy chương đồng `bronze_medals` mà quốc gia đó đạt được tại Thế vận hội Olympic.

Viết một giải pháp SQL để sắp xếp bảng tổng sắp huy chương Olympic theo các quy tắc ưu tiên sau:
1. Số huy chương vàng `gold_medals` giảm dần.
2. Nếu bằng nhau, số huy chương bạc `silver_medals` giảm dần.
3. Nếu vẫn bằng nhau, số huy chương đồng `bronze_medals` giảm dần.
4. Nếu tất cả các loại huy chương đều bằng nhau, sắp xếp theo tên quốc gia `country` tăng dần theo bảng chữ cái.

Trả về toàn bộ bảng kết quả gồm bốn cột `country`, `gold_medals`, `silver_medals`, và `bronze_medals` theo thứ tự quy định.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Olympic`:

| country | gold_medals | silver_medals | bronze_medals |
| :--- | :--- | :--- | :--- |
| China | 10 | 10 | 20 |
| South Sudan | 0 | 0 | 1 |
| USA | 10 | 10 | 20 |
| Israel | 2 | 2 | 3 |
| Egypt | 2 | 2 | 2 |

#### Kết quả đầu ra (Output):

| country | gold_medals | silver_medals | bronze_medals |
| :--- | :--- | :--- | :--- |
| China | 10 | 10 | 20 |
| USA | 10 | 10 | 20 |
| Israel | 2 | 2 | 3 |
| Egypt | 2 | 2 | 2 |
| South Sudan | 0 | 0 | 1 |

#### Giải thích:

- China và USA có cùng số huy chương vàng (10), bạc (10) và đồng (20). Do đó xét theo tên quốc gia: 'China' đứng trước 'USA' theo bảng chữ cái.
- Israel và Egypt cùng có 2 vàng, 2 bạc; nhưng Israel có 3 đồng (nhiều hơn 2 đồng của Egypt) nên Israel đứng trước Egypt.
- South Sudan có 0 vàng nên đứng cuối cùng.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT country, gold_medals, silver_medals, bronze_medals
FROM Olympic
ORDER BY gold_medals DESC, silver_medals DESC, bronze_medals DESC, country ASC;
```

```sql:solution:mssql
SELECT [country], [gold_medals], [silver_medals], [bronze_medals]
FROM [Olympic]
ORDER BY [gold_medals] DESC, [silver_medals] DESC, [bronze_medals] DESC, [country] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Olympic (
    country VARCHAR(50),
    gold_medals INT,
    silver_medals INT,
    bronze_medals INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Olympic')
CREATE TABLE [Olympic] (
    [country] VARCHAR(50),
    [gold_medals] INT,
    [silver_medals] INT,
    [bronze_medals] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('China', '10', '10', '20');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('South Sudan', '0', '0', '1');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('USA', '10', '10', '20');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Israel', '2', '2', '3');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Egypt', '2', '2', '2');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('China', '10', '10', '20');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('South Sudan', '0', '0', '1');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('USA', '10', '10', '20');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Israel', '2', '2', '3');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Egypt', '2', '2', '2');
```

```testcase:002-sample:sample:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('China', '10', '10', '20');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('China', '10', '10', '20');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('South Sudan', '0', '0', '1');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('South Sudan', '0', '0', '1');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('USA', '10', '10', '20');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('USA', '10', '10', '20');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Israel', '2', '2', '3');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Israel', '2', '2', '3');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Egypt', '2', '2', '2');
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Egypt', '2', '2', '2');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('China', '10', '10', '20');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('China', '10', '10', '20');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('South Sudan', '0', '0', '1');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('South Sudan', '0', '0', '1');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('USA', '10', '10', '20');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('USA', '10', '10', '20');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Israel', '2', '2', '3');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Israel', '2', '2', '3');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Egypt', '2', '2', '2');
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Egypt', '2', '2', '2');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('China', '10', '10', '20');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('China', '10', '10', '20');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 5, 3, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 5, 3, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Japan', 10, 10, 10), ('France', 10, 10, 10);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Japan', 10, 10, 10), ('France', 10, 10, 10);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 7, 7, 7);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 10, 9, 8);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 13, 11, 9);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 1, 13, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 4, 0, 11);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 7, 7, 7);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 10, 9, 8);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 13, 11, 9);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 1, 13, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 4, 0, 11);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 8, 8, 8);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 11, 10, 9);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 14, 12, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 2, 14, 11);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 5, 1, 12);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 8, 3, 13);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 8, 8, 8);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 11, 10, 9);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 14, 12, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 2, 14, 11);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 5, 1, 12);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 8, 3, 13);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 9, 9, 9);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 12, 11, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 0, 13, 11);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 3, 0, 12);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 6, 2, 13);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 9, 4, 14);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Japan', 12, 6, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 9, 9, 9);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 12, 11, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 0, 13, 11);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 3, 0, 12);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 6, 2, 13);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 9, 4, 14);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Japan', 12, 6, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 10, 10, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 13, 12, 11);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 1, 14, 12);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 10, 10, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 13, 12, 11);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 1, 14, 12);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 11, 11, 11);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 14, 13, 12);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 2, 0, 13);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 5, 2, 14);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 11, 11, 11);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 14, 13, 12);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 2, 0, 13);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 5, 2, 14);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 12, 12, 12);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 0, 14, 13);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 3, 1, 14);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 6, 3, 0);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 9, 5, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 12, 12, 12);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 0, 14, 13);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 3, 1, 14);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 6, 3, 0);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 9, 5, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 13, 13, 13);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 1, 0, 14);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 4, 2, 0);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 7, 4, 1);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 10, 6, 2);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 13, 8, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 13, 13, 13);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 1, 0, 14);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 4, 2, 0);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 7, 4, 1);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 10, 6, 2);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 13, 8, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 14, 14, 14);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 2, 1, 0);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 5, 3, 1);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 8, 5, 2);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 11, 7, 3);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 14, 9, 4);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Japan', 2, 11, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 14, 14, 14);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 2, 1, 0);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 5, 3, 1);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 8, 5, 2);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 11, 7, 3);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 14, 9, 4);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Japan', 2, 11, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 0, 0, 0);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 3, 2, 1);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 6, 4, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 0, 0, 0);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 3, 2, 1);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 6, 4, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 1, 1, 1);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 4, 3, 2);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 7, 5, 3);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 10, 7, 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 1, 1, 1);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 4, 3, 2);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 7, 5, 3);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 10, 7, 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 2, 2, 2);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 5, 4, 3);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 8, 6, 4);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 11, 8, 5);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 14, 10, 6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 2, 2, 2);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 5, 4, 3);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 8, 6, 4);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 11, 8, 5);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 14, 10, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 3, 3, 3);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 6, 5, 4);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 9, 7, 5);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 12, 9, 6);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 0, 11, 7);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 3, 13, 8);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 3, 3, 3);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 6, 5, 4);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 9, 7, 5);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 12, 9, 6);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 0, 11, 7);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 3, 13, 8);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 4, 4, 4);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 7, 6, 5);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 10, 8, 6);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 13, 10, 7);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 1, 12, 8);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 4, 14, 9);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Japan', 7, 1, 10);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 4, 4, 4);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 7, 6, 5);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 10, 8, 6);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 13, 10, 7);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 1, 12, 8);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 4, 14, 9);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Japan', 7, 1, 10);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 5, 5, 5);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 8, 7, 6);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 11, 9, 7);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 5, 5, 5);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 8, 7, 6);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 11, 9, 7);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 6, 6, 6);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 9, 8, 7);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 12, 10, 8);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 0, 12, 9);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 6, 6, 6);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 9, 8, 7);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 12, 10, 8);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 0, 12, 9);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 7, 7, 7);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 10, 9, 8);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 13, 11, 9);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 1, 13, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 4, 0, 11);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 7, 7, 7);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 10, 9, 8);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 13, 11, 9);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 1, 13, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 4, 0, 11);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 8, 8, 8);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 11, 10, 9);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 14, 12, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 2, 14, 11);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 5, 1, 12);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 8, 3, 13);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 8, 8, 8);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 11, 10, 9);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 14, 12, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 2, 14, 11);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 5, 1, 12);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 8, 3, 13);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 9, 9, 9);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 12, 11, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 0, 13, 11);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Malaysia', 3, 0, 12);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Singapore', 6, 2, 13);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Philippines', 9, 4, 14);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Japan', 12, 6, 0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 9, 9, 9);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 12, 11, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 0, 13, 11);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Malaysia', 3, 0, 12);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Singapore', 6, 2, 13);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Philippines', 9, 4, 14);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Japan', 12, 6, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Vietnam', 10, 10, 10);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Thailand', 13, 12, 11);
INSERT INTO Olympic (country, gold_medals, silver_medals, bronze_medals) VALUES ('Indonesia', 1, 14, 12);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Vietnam', 10, 10, 10);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Thailand', 13, 12, 11);
INSERT INTO [Olympic] ([country], [gold_medals], [silver_medals], [bronze_medals]) VALUES ('Indonesia', 1, 14, 12);
```

