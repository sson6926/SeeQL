---
title: "Các quốc gia lớn"
slug: "cac-quoc-gia-lon"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Filter"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `World`


| Column Name | Type    |
| :------------ | :-------- |
| name        | varchar |
| continent   | varchar |
| area        | int     |
| population  | int     |
| gdp         | bigint  |

`name` là khóa chính (cột có giá trị duy nhất) của bảng này.
Mỗi dòng trong bảng này cung cấp thông tin về tên của một quốc gia, châu lục tương ứng, diện tích, dân số và tổng sản phẩm quốc nội (GDP).

Một quốc gia được xem là **lớn (big)** nếu thỏa mãn ít nhất một trong hai điều kiện sau:

- Có diện tích ít nhất ba triệu km² (nghĩa là `3000000`), hoặc
- Có dân số ít nhất hai mươi lăm triệu người (nghĩa là `25000000`).

Viết câu lệnh SQL để tìm tên (`name`), dân số (`population`) và diện tích (`area`) của các **quốc gia lớn**.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `World`:


| name        | continent | area    | population | gdp          |
| :------------ | :---------- | :-------- | :----------- | :------------- |
| Afghanistan | Asia      | 652230  | 25500100   | 20343000000  |
| Albania     | Europe    | 28748   | 2831741    | 12960000000  |
| Algeria     | Africa    | 2381741 | 37100000   | 188681000000 |
| Andorra     | Europe    | 468     | 78115      | 3712000000   |
| Angola      | Africa    | 1246700 | 20609294   | 100990000000 |

#### Kết quả đầu ra (Output):


| name        | population | area    |
| :------------ | :----------- | :-------- |
| Afghanistan | 25500100   | 652230  |
| Algeria     | 37100000   | 2381741 |

#### Giải thích:

- Afghanistan có dân số là 25,500,100 (lớn hơn hoặc bằng 25,000,000), do đó được tính là quốc gia lớn.
- Algeria có diện tích là 2,381,741 km² và dân số là 37,100,000 (lớn hơn hoặc bằng 25,000,000), do đó được tính là quốc gia lớn.
- Albania, Andorra và Angola không thỏa mãn bất kỳ điều kiện nào nên không xuất hiện trong kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT name, population, area
FROM World
WHERE area >= 3000000 OR population >= 25000000;
```

```sql:solution:mssql
SELECT [name], [population], [area]
FROM [World]
WHERE [area] >= 3000000 OR [population] >= 25000000;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS World (
    name VARCHAR(255),
    continent VARCHAR(255),
    area INT,
    population INT,
    gdp BIGINT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'World')
CREATE TABLE [World] (
    [name] VARCHAR(255),
    [continent] VARCHAR(255),
    [area] INT,
    [population] INT,
    [gdp] BIGINT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Afghanistan', 'Asia', '652230', '25500100', '20343000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Albania', 'Europe', '28748', '2831741', '12960000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Algeria', 'Africa', '2381741', '37100000', '188681000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Andorra', 'Europe', '468', '78115', '3712000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Angola', 'Africa', '1246700', '20609294', '100990000000');
```

```testcase:001-sample:sample:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Albania', 'Europe', 28748, 2831741, 12960000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Algeria', 'Africa', 2381741, 37100000, 188681000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Andorra', 'Europe', 468, 78115, 3712000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Angola', 'Africa', 1246700, 20609294, 100990000000);
```

```testcase:002-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Afghanistan', 'Asia', '652230', '25500100', '20343000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Albania', 'Europe', '28748', '2831741', '12960000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Algeria', 'Africa', '2381741', '37100000', '188681000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Andorra', 'Europe', '468', '78115', '3712000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Angola', 'Africa', '1246700', '20609294', '100990000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Brazil', 'South America', '8515767', '214300000', '1608000000000');
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Canada', 'North America', '9984670', '38250000', '1988000000000');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Albania', 'Europe', 28748, 2831741, 12960000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Algeria', 'Africa', 2381741, 37100000, 188681000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Andorra', 'Europe', 468, 78115, 3712000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Angola', 'Africa', 1246700, 20609294, 100990000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Brazil', 'South America', 8515767, 214300000, 1608000000000);
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Canada', 'North America', 9984670, 38250000, 1988000000000);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO World (name, continent, area, population, gdp) VALUES ('Afghanistan', 'Asia', '652230', '25500100', '20343000000');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [World] ([name], [continent], [area], [population], [gdp]) VALUES ('Afghanistan', 'Asia', 652230, 25500100, 20343000000);
```
